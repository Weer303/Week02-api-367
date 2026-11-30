import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CreateEquipmentDto,
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
  Equipment,
  EquipmentStatus,
  EquipmentType,
} from './dto/create-equipment.dto.js';

@Injectable()
export class EquipmentsService {
  private equipments: Equipment[] = [
    { id: 1, name: 'Canon EOS R6', type: 'camera', status: 'available', pricePerDay: 1200, year: 2565 },
    { id: 2, name: 'MacBook Pro 14', type: 'laptop', status: 'borrowed', pricePerDay: 1500, year: 2566 },
    { id: 3, name: 'Epson EB-X51', type: 'projector', status: 'repair', pricePerDay: 800, year: 2564 },
    { id: 4, name: 'Ultrasonic Sensor HC-SR04', type: 'sensor', status: 'available', pricePerDay: 50, year: 2567 },
  ];

  // ข้อ 1 & 3: กรอง type และ status พร้อมกันได้ + ถ้าค่าไม่อยู่ในรายการคืน 400
  findAll(type?: string, status?: string): Equipment[] {
    if (type !== undefined && !EQUIPMENT_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException('Invalid type parameter');
    }
    if (status !== undefined && !EQUIPMENT_STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException('Invalid status parameter');
    }

    return this.equipments.filter((item) => {
      const matchType = type ? item.type === type : true;
      const matchStatus = status ? item.status === status : true;
      return matchType && matchStatus;
    });
  }

  // ข้อ 2: ค้นหาจากชื่ออุปกรณ์แบบไม่แยกตัวพิมพ์ใหญ่-เล็ก
  search(q?: string): Equipment[] {
    const keyword = (q ?? '').trim().toLowerCase();
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  create(dto: CreateEquipmentDto): Equipment {
    const nextId =
      this.equipments.length > 0
        ? Math.max(...this.equipments.map((e) => e.id)) + 1
        : 1;

    const created: Equipment = {
      id: nextId,
      name: dto.name.trim(),
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    };

    this.equipments.push(created);
    return created;
  }
}