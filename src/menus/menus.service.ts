import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateMenuDto, MenuItem } from './dto/create-menu.dto.js';

@Injectable()
export class MenusService {
  private menus: MenuItem[] = [
    { id: 1, name: 'Khao Pad Kra Pao Moo', shop: 'Kru Aoy Kitchen', category: 'rice', price: 45, spicyLevel: 3 },
    { id: 2, name: 'Bamee Moo Daeng', shop: 'Noodle House', category: 'noodle', price: 50, spicyLevel: 1 },
    { id: 3, name: 'Iced Thai Tea', shop: 'Sweet Corner', category: 'drink', price: 25, spicyLevel: 0 },
    { id: 4, name: 'Mango Sticky Rice', shop: 'Sweet Corner', category: 'dessert', price: 60, spicyLevel: 0 },
  ];

  // การกรอง: รับ shop และ maxPrice ส่งมาพร้อมกันได้ ต้องกรองทั้งสองเงื่อนไข
  // เมื่อ maxPrice ไม่ใช่จำนวนเต็มตั้งแต่ 0 ขึ้นไป ต้องคืนรหัส 400
  findAll(shop?: string, maxPrice?: string): MenuItem[] {
    let parsedMaxPrice: number | undefined;

    if (maxPrice !== undefined) {
      if (!/^-?\d+$/.test(maxPrice.trim())) {
        throw new BadRequestException('maxPrice must be an integer greater than or equal to 0');
      }
      parsedMaxPrice = Number(maxPrice.trim());
      if (!Number.isInteger(parsedMaxPrice) || parsedMaxPrice < 0) {
        throw new BadRequestException('maxPrice must be an integer greater than or equal to 0');
      }
    }

    return this.menus.filter((item) => {
      const matchShop = shop ? item.shop === shop : true;
      const matchMaxPrice =
        parsedMaxPrice !== undefined ? item.price <= parsedMaxPrice : true;
      return matchShop && matchMaxPrice;
    });
  }

  // การค้นหา: GET /v1/menus/search?q= ค้นจากชื่ออาหารและชื่อร้าน โดยไม่แยกตัวพิมพ์ใหญ่เล็ก
  search(q?: string): MenuItem[] {
    const keyword = (q ?? '').trim().toLowerCase();
    return this.menus.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
  }

  create(dto: CreateMenuDto): MenuItem {
    const nextId =
      this.menus.length > 0 ? Math.max(...this.menus.map((m) => m.id)) + 1 : 1;

    const created: MenuItem = {
      id: nextId,
      name: dto.name.trim(),
      shop: dto.shop.trim(),
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };

    this.menus.push(created);
    return created;
  }
}