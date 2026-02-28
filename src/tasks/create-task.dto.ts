import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, MinLength, MaxLength, IsEnum, IsNumber } from 'class-validator';

enum TaskStatus {
  todo = 'todo',
  in_progress = 'in_progress',
  done = 'done'
}

export class CreateTaskDto {
  @ApiProperty({
    description: 'Название задачи',
    example: 'Оптимизировать код'
  })
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  @MinLength(1, { message: 'Title must not be empty' })
  @MaxLength(200, { message: 'Title must not exceed 200 characters' })
  title: string;

  @ApiProperty({
    description: 'Описание задачи',
    example: 'Оптимизировать код для повышения производительности'
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: 'Description must not exceed 1000 characters' })
  description?: string;

  @ApiProperty({
    description: 'Статус задачи',
    example: 'todo',
    enum: TaskStatus
  })
  @IsOptional()
  @IsEnum(TaskStatus, { message: 'Invalid status' })
  status?: TaskStatus = TaskStatus.todo;

  @ApiProperty({
    description: 'ID доски, к которой относится задача',
    example: 1
  })
  @IsNotEmpty({ message: 'boardId is required' })
  @IsNumber()
  boardId: number;

  @ApiProperty({
    description: 'ID пользователя, к которому относится задача',
    example: 1
  })
  @IsNotEmpty({ message: 'userId is required' })
  @IsNumber()
  userId: number;
}
