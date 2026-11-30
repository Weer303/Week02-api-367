import { BadRequestException, Injectable } from '@nestjs/common';
import {
  BOOKING_ROOMS,
  Booking,
  BookingRoom,
  CreateBookingDto,
} from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [
    { id: 1, room: 'R301', bookedBy: 'Somchai Jai-dee', date: '2026-12-01', startHour: 9, hours: 2 },
    { id: 2, room: 'R302', bookedBy: 'Anong Rak-ngan', date: '2026-12-01', startHour: 13, hours: 3 },
    { id: 3, room: 'R401', bookedBy: 'Somchai Jai-dee', date: '2026-12-02', startHour: 10, hours: 1 },
    { id: 4, room: 'R402', bookedBy: 'Kanya Meekul', date: '2026-12-03', startHour: 14, hours: 2 },
  ];

  private isValidDateYYYYMMDD(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }
    const [yearStr, monthStr, dayStr] = value.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }

    const parsed = new Date(Date.UTC(year, month - 1, day));
    return (
      parsed.getUTCFullYear() === year &&
      parsed.getUTCMonth() === month - 1 &&
      parsed.getUTCDate() === day
    );
  }

  // การกรอง: รับ room และ date ส่งมาพร้อมกันได้ ต้องกรองทั้งสองเงื่อนไข
  // เมื่อ date ไม่ตรงรูปแบบ YYYY-MM-DD หรือ startHour อยู่นอกช่วง 8..18 ต้องคืนรหัส 400
  findAll(room?: string, date?: string, startHour?: string): Booking[] {
    if (date !== undefined && !this.isValidDateYYYYMMDD(date)) {
      throw new BadRequestException('date must be in YYYY-MM-DD format');
    }

    let parsedStartHour: number | undefined;
    if (startHour !== undefined) {
      if (!/^-?\d+$/.test(startHour.trim())) {
        throw new BadRequestException('startHour must be an integer between 8 and 18');
      }
      parsedStartHour = Number(startHour.trim());
      if (
        !Number.isInteger(parsedStartHour) ||
        parsedStartHour < 8 ||
        parsedStartHour > 18
      ) {
        throw new BadRequestException('startHour must be an integer between 8 and 18');
      }
    }

    return this.bookings.filter((item) => {
      const matchRoom = room ? item.room === (room as BookingRoom) : true;
      const matchDate = date ? item.date === date : true;
      const matchStartHour =
        parsedStartHour !== undefined ? item.startHour === parsedStartHour : true;
      return matchRoom && matchDate && matchStartHour;
    });
  }

  // การค้นหา: GET /v1/bookings/search?q= ค้นจากชื่อผู้จอง โดยไม่แยกตัวพิมพ์ใหญ่เล็ก
  search(q?: string): Booking[] {
    const keyword = (q ?? '').trim().toLowerCase();
    return this.bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  create(dto: CreateBookingDto): Booking {
    if (!this.isValidDateYYYYMMDD(dto.date)) {
      throw new BadRequestException('date must be in YYYY-MM-DD format');
    }

    if (
      roomInvalid(dto.room)
    ) {
      throw new BadRequestException('Invalid room');
    }

    const nextId =
      this.bookings.length > 0 ? Math.max(...this.bookings.map((b) => b.id)) + 1 : 1;

    const created: Booking = {
      id: nextId,
      room: dto.room,
      bookedBy: dto.bookedBy.trim(),
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };

    this.bookings.push(created);
    return created;
  }
}

function roomInvalid(room: string): boolean {
  return !BOOKING_ROOMS.includes(room as BookingRoom);
}