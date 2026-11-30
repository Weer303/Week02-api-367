import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { EquipmentsService } from './equipments.service.js';

@Controller('v1/equipments')
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // ต้องอยู่ก่อน route ที่มี parameter (:id) เสมอ
  @Get('search')
  search(@Query('q') q?: string) {
    return this.equipmentsService.search(q);
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {
    return this.equipmentsService.findAll(type, status);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    return this.equipmentsService.create(dto);
  }
}