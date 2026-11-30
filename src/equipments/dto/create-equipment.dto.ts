import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';

export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export class CreateEquipmentDto {
  @IsString()
  @Length(1, 120)
  name: string;

  @IsIn(EQUIPMENT_TYPES)
  type: EquipmentType;

  @IsIn(EQUIPMENT_STATUSES)
  status: EquipmentStatus;

  @IsInt()
  @Min(0)
  @Max(5000)
  pricePerDay: number;

  @IsInt()
  @Min(2550)
  @Max(2569)
  year: number;
}