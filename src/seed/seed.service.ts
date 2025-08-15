import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/products/entities';
import { ProductsService } from 'src/products/products.service';
import { initialData } from './data/seed-data';

@Injectable()
export class SeedService {
  constructor(private readonly productService: ProductsService) {}

  async runSeed() {
    await this.deleteAllProducts();
    const products = initialData.products;
    const promises: Promise<any>[] = [];

    products.forEach((p) => promises.push(this.productService.create(p)));

    const result = await Promise.all(promises);
    console.log({ result });
    return `Seed executed `;
  }
  async deleteAllProducts() {
    await this.productService.deleteAll();
  }
}
