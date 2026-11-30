import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Controller('v1/bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // วางไว้ก่อน route ที่มี parameter (:id) เสมอ
  @Get('search')
  search(@Query('q') q?: string) {
    return this.bookingsService.search(q);
  }

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('startHour') startHour?: string,
  ) {
    return this.bookingsService.findAll(room, date, startHour);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookingsService.create(dto);
  }
}