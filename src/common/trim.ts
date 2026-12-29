import { Transform } from 'class-transformer';

// Property decorator that removes spaces around text input.
export const Trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
