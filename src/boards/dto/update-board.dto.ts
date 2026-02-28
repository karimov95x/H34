import { ApiProperty } from '@nestjs/swagger/dist/decorators/api-property.decorator';
import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';

export class UpdateBoardDto {
  @ApiProperty({
    description: 'Название доски',
    example: 'Проект A'
  })
  @IsOptional()
  @IsString()
  @MinLength(1, { message: 'Title must not be empty' })
  @MaxLength(100, { message: 'Title must not exceed 100 characters' })
  title?: string;
}