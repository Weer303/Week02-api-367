import { BadRequestException, Injectable } from '@nestjs/common';
import { bookings } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

export type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

@Injectable()
export class BookingsService {
  private bookings: Booking[] = bookings;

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
      const matchRoom = room ? item.room === room : true;
      const matchDate = date ? item.date === date : true;
      const matchStartHour =
        parsedStartHour !== undefined ? item.startHour === parsedStartHour : true;
      return matchRoom && matchDate && matchStartHour;
    });
  }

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

    const nextId =
      this.bookings.length > 0 ? Math.max(...this.bookings.map((b) => b.id)) + 1 : 1;

    const created: Booking = {
      id: nextId,
      room: dto.room.trim(),
      bookedBy: dto.bookedBy.trim(),
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };

    this.bookings.push(created);
    return created;
  }
}