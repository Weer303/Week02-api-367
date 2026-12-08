import { BadRequestException, Injectable } from '@nestjs/common';
import { menus } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';

export type MenuItem = {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
};

@Injectable()
export class MenusService {
  private menus: MenuItem[] = menus;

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
      category: dto.category.trim(),
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };

    this.menus.push(created);
    return created;
  }
}