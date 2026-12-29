import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BasketModule } from './basket/basket.module';
import { BooksModule } from './books/books.module';
import { RequestLoggerMiddleware } from './common/request-logger.middleware';
import { databaseConfig } from './config/database.config';
import { OrdersModule } from './orders/orders.module';
import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [TypeOrmModule.forRootAsync({ useFactory: databaseConfig }), BooksModule, BasketModule, ReviewsModule, OrdersModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes('*');
  }
}
