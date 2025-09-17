import { Controller, Get, Post, Put, Delete, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { ItemService } from '../services/item.service';
import { Item } from '../entities/item.entity';

@Controller('api/items')
export class ItemController {
  constructor(private readonly itemService: ItemService) {}

  @Get()
  async findAll(): Promise<Item[]> {
    return this.itemService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Item> {
    const item = await this.itemService.findOne(+id);
    if (!item) {
      throw new HttpException('Item not found', HttpStatus.NOT_FOUND);
    }
    return item;
  }

  @Post()
  async create(@Body() item: Partial<Item>): Promise<Item> {
    return this.itemService.create(item);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() item: Partial<Item>): Promise<Item> {
    return this.itemService.update(+id, item);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.itemService.remove(+id);
  }
}