import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { MenusService } from './menus.service.js';

@Controller('v1/menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // วางไว้ก่อน route ที่มี parameter (:id) เสมอ
  @Get('search')
  search(@Query('q') q?: string) {
    return this.menusService.search(q);
  }

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
  ) {
    return this.menusService.findAll(shop, maxPrice);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }
}