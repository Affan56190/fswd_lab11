import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, MoreThanOrEqual, Repository } from 'typeorm';
import { BasketItem } from '../basket/basket-item.entity';
import { priceBasket } from '../basket/basket-totals';
import { Book } from '../books/book.entity';
import { PlaceOrderDto } from './dto/place-order.dto';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orders: Repository<Order>,
    private readonly dataSource: DataSource,
  ) {}

  history(customerId: number) {
    return this.orders.find({ where: { customerId }, order: { id: 'DESC' } });
  }

  // Everything runs in one transaction: if any book is short, nothing is saved.
  place(dto: PlaceOrderDto) {
    return this.dataSource.transaction(async (manager) => {
      const rows = await manager.find(BasketItem, {
        where: { customerId: dto.customerId },
        order: { book: { id: 'ASC' } },
      });
      if (rows.length === 0) throw new BadRequestException('The basket is empty');

      // Empty the basket first. A second click finds the rows gone and stops here.
      const emptied = await manager.delete(BasketItem, { id: In(rows.map((row) => row.id)) });
      if (emptied.affected !== rows.length) throw new ConflictException('This basket was already checked out');

      for (const { book, copies } of rows) {
        const taken = await manager.decrement(Book, { id: book.id, stock: MoreThanOrEqual(copies) }, 'stock', copies);
        if (!taken.affected) throw new ConflictException(`Not enough copies of "${book.title}" left`);
      }

      const { items, delivery, total } = priceBasket(rows);
      const lines = items.map(({ bookId, title, price, copies }) => ({ bookId, title, price, copies }));
      return manager.save(manager.create(Order, { ...dto, lines, delivery, total }));
    });
  }

  // Keeps the order in the history and returns its books to stock.
  cancel(id: number) {
    return this.dataSource.transaction(async (manager) => {
      const changed = await manager.update(Order, { id, status: 'Placed' }, { status: 'Cancelled' });
      const order = await manager.findOneBy(Order, { id });
      if (!order) throw new NotFoundException(`Order ${id} was not found`);
      if (!changed.affected) throw new BadRequestException('This order is already cancelled');

      for (const line of [...order.lines].sort((a, b) => a.bookId - b.bookId)) {
        await manager.increment(Book, { id: line.bookId }, 'stock', line.copies);
      }
      return order;
    });
  }
}
