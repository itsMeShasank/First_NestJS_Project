import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { BookEntity } from './entities/book.entity';
import { BookDto } from './DTO/book-dto';
import { randomUUID } from 'crypto';
@Injectable()
export class BookService {
  private books: BookEntity[] = [];
  getAllBooks(): BookDto[] {
    return this.books;
  }
  findOneBook(bookId: string): BookDto {
    const foundBook = this.books.find((book) => book.id === bookId);
    if (!foundBook)
      throw new HttpException('BookEntity not found', HttpStatus.NOT_FOUND);
    return foundBook;
  }
  createBook(bookDto: BookDto): BookDto {
    const book: BookEntity = {
      id: randomUUID(),
      ...bookDto,
    };
    this.books.push(book);
    return book;
  }
  updateBook(bookDto: BookDto, bookId: string): BookDto {
    const foundBook = this.books.find((book) => book.id === bookId);
    if (!foundBook)
      throw new HttpException('BookEntity not found', HttpStatus.NOT_FOUND);
    foundBook.name = bookDto.name;
    foundBook.description = bookDto.description;
    foundBook.author = bookDto.author;
    foundBook.price = bookDto.price;
    foundBook.quantity = bookDto.quantity;
    return foundBook;
  }
  deleteBook(bookId: string): void {
    const foundBook = this.books.find((book) => book.id === bookId);
    if (!foundBook)
      throw new HttpException('BookEntity not found', HttpStatus.NOT_FOUND);
    this.books = this.books.filter((book) => book.id !== bookId);
  }
}
