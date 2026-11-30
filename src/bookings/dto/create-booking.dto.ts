import { IsIn, IsInt, IsString, Length, Matches, Max, Min } from 'class-validator';

export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type BookingRoom = (typeof BOOKING_ROOMS)[number];

export interface Booking {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export class CreateBookingDto {
  @IsIn(BOOKING_ROOMS)
  room: BookingRoom;

  @IsString()
  @Length(1, 80)
  bookedBy: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'date must be in YYYY-MM-DD format',
  })
  date: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours: number;
}