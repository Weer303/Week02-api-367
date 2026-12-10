import { BadRequestException, Injectable } from '@nestjs/common';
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
    if (type !== undefined && type.trim() !== '') {
      const validTypes = ['camera', 'laptop', 'projector', 'sensor'];
      if (!validTypes.includes(type)) {
        throw new BadRequestException('Invalid type parameter');
      }
    }

    if (status !== undefined && status.trim() !== '') {
      const validStatuses = ['available', 'borrowed', 'repair'];
      if (!validStatuses.includes(status)) {
        throw new BadRequestException('Invalid status parameter');
      }
    }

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
    const validTypes = ['camera', 'laptop', 'sensor', 'projector'];
    const validStatuses = ['available', 'borrowed', 'repair'];

    if (typeof dto.name !== 'string') {
      throw new BadRequestException('name ต้องเป็นข้อความ');
    }
    const trimmedName = dto.name.trim();
    if (trimmedName.length < 1 || trimmedName.length > 120) {
      throw new BadRequestException('name ต้องมีความยาว 1 ถึง 120 อักขระ');
    }

    if (typeof dto.type !== 'string' || !validTypes.includes(dto.type.trim())) {
      throw new BadRequestException(
        'type รับเฉพาะ camera, laptop, sensor และ projector',
      );
    }

    if (
      typeof dto.status !== 'string' ||
      !validStatuses.includes(dto.status.trim())
    ) {
      throw new BadRequestException(
        'status รับเฉพาะ available, borrowed และ repair',
      );
    }

    if (
      typeof dto.pricePerDay !== 'number' ||
      !Number.isInteger(dto.pricePerDay) ||
      dto.pricePerDay < 0 ||
      dto.pricePerDay > 5000
    ) {
      throw new BadRequestException(
        'pricePerDay ต้องเป็นจำนวนเต็ม ตั้งแต่ 0 ถึง 5000',
      );
    }

    if (
      typeof dto.year !== 'number' ||
      !Number.isInteger(dto.year) ||
      dto.year < 2550 ||
      dto.year > 2569
    ) {
      throw new BadRequestException(
        'year ต้องเป็นจำนวนเต็ม ตั้งแต่ 2550 ถึง 2569',
      );
    }

    const nextId =
      this.equipments.length > 0
        ? Math.max(...this.equipments.map((e) => e.id)) + 1
        : 1;

    const created: Equipment = {
      id: nextId,
      name: trimmedName,
      type: dto.type.trim(),
      status: dto.status.trim(),
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    };

    this.equipments.push(created);
    return created;
  }
}
