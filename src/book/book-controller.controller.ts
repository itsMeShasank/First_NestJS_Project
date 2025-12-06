import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { BookDto } from './DTO/book-dto';
import { BookService } from './book.service';

@Controller('books')
export class BookController {
  private bookService: BookService;
  constructor(bookService: BookService) {
    this.bookService = bookService;
  }
  @Get('all')
  @HttpCode(HttpStatus.OK)
  findAllBooks() {
    return this.bookService.getAllBooks();
  }
  @Get(':bookId')
  @HttpCode(HttpStatus.OK)
  findOneBook(@Param('bookId') bookId: string) {
    return this.bookService.findOneBook(bookId);
  }
  @Post('save')
  @HttpCode(HttpStatus.CREATED)
  createBook(@Body() book: BookDto) {
    return this.bookService.createBook(book);
  }
  @Put('update/:bookId')
  @HttpCode(HttpStatus.ACCEPTED)
  updateBook(@Param('bookId') bookId: string, @Body() book: BookDto) {
    return this.bookService.updateBook(book, bookId);
  }
  @Delete('delete/:bookId')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteBook(@Param('bookId') bookId: string) {
    return this.bookService.deleteBook(bookId);
  }
}
