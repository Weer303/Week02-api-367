import { Injectable } from '@nestjs/common';
import { equipments } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';

export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

@Injectable()
export class EquipmentsService {
  private equipments: Equipment[] = equipments;

  findAll(type?: string, status?: string): Equipment[] {
    return this.equipments.filter((item) => {
      const matchType = type ? item.type === type : true;
      const matchStatus = status ? item.status === status : true;
      return matchType && matchStatus;
    });
  }

  search(q?: string): Equipment[] {
    const keyword = (q ?? '').trim().toLowerCase();
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  create(dto: CreateEquipmentDto): Equipment {
    const nextId =
      this.equipments.length > 0 ? Math.max(...this.equipments.map((e) => e.id)) + 1 : 1;

    const created: Equipment = {
      id: nextId,
      name: dto.name.trim(),
      type: dto.type.trim(),
      status: dto.status.trim(),
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    };

    this.equipments.push(created);
    return created;
  }
}