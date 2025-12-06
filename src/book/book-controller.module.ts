import { Module } from '@nestjs/common';
import { BookController } from './book-controller.controller';
import { BookService } from './book.service';

@Module({
  imports: [],
  controllers: [BookController],
  providers: [BookService],
})
export class BookControllerModule {}
