import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';

export class CreateBoardDto {

  @ApiProperty({
    description: 'Название доски',
    example: 'Обучение Full Stack Development'
  })
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  @MinLength(1, { message: 'Title must not be empty' })
  @MaxLength(100, { message: 'Title must not exceed 100 characters' })
  title: string;
}
