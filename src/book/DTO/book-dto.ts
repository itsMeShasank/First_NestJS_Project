import { IsNumber, IsString, Length, MinLength } from 'class-validator';

export class BookDto {
  @IsString()
  @Length(3, 100)
  name: string;
  @IsString()
  @MinLength(5)
  description: string;
  @IsString()
  @Length(3, 50)
  author: string;
  @IsNumber()
  price: number;
  @IsNumber()
  quantity: number;
}
