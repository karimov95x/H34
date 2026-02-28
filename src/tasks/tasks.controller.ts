import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Delete,
  Patch,
  ParseEnumPipe,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { TaskStatus } from '@prisma/client';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskDto } from './update-task.dto';
import { ApiOperation, ApiTags, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';

@ApiTags('Tasks')
@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @ApiOperation({ summary: 'Создать новую задачу' })
  @ApiResponse({ status: 201, description: 'Задача успешно создана' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  @Post()
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @ApiOperation({ summary: 'Получить все задачи' })
  @ApiResponse({ status: 200, description: 'Список задач успешно получен' })
  @ApiQuery({ name: 'boardId', required: false, type: Number, description: 'ID доски' })
  @ApiQuery({ name: 'userId', required: false, type: Number, description: 'ID пользователя' })
  @ApiQuery({ name: 'status', required: false, enum: TaskStatus, description: 'Статус задачи' })
  @Get()
  findAll(
    @Query('boardId', new ParseIntPipe({ optional: true })) boardId?: number,
    @Query('userId', new ParseIntPipe({ optional: true })) userId?: number,
    @Query('status', new ParseEnumPipe(TaskStatus)) status?: TaskStatus,
  ) {
    if (boardId) {
      return this.tasksService.findByBoardId(boardId);
    }
    if (userId) {
      return this.tasksService.findByUserId(userId);
    }
    if (status) {
      return this.tasksService.findByStatus(status);
    }
    return this.tasksService.findAll();
  }

  @ApiOperation({ summary: 'Получить задачу по ID' })
  @ApiResponse({ status: 200, description: 'Задача успешно получена' })
  @ApiResponse({ status: 404, description: 'Задача не найдена' })
  @ApiParam({ name: 'id', type: Number, description: 'ID задачи' })
  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.findById(id);
  }

  @ApiOperation({ summary: 'Обновить задачу по ID' })
  @ApiResponse({ status: 200, description: 'Задача успешно обновлена' })
  @ApiResponse({ status: 404, description: 'Задача не найдена' })
  @ApiParam({ name: 'id', type: Number, description: 'ID задачи' })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto) {
    return this.tasksService.update(id, dto);
  }

  @ApiOperation({ summary: 'Удалить задачу по ID' })
  @ApiResponse({ status: 200, description: 'Задача успешно удалена' })
  @ApiResponse({ status: 404, description: 'Задача не найдена' })
  @ApiParam({ name: 'id', type: Number, description: 'ID задачи' })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.delete(id);
  }
}
