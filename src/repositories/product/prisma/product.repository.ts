import { PrismaClient } from "../../../generated/prisma/index";
import { Product } from "../../../entities/product";
import type { ProductRepository } from "../product.repositorie";
import { inject, injectable } from "tsyringe";

@injectable()
export class ProductRepositoryPrisma implements ProductRepository {
  public constructor(@inject("PrismaKey") private repository: PrismaClient) {}

  public async save(product: Product): Promise<void> {
    const data = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };
    await this.repository.product.create({ data });
  }
  public async list(): Promise<Product[]> {
    const dbProducts = await this.repository.product.findMany();
    const products = dbProducts.map((product) =>
      Product.createFullProduct(
        product.id,
        product.name,
        product.price,
        product.quantity
      )
    );
    return products;
  }
  public async update(product: Product): Promise<void> {
    const data = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };

    await this.repository.product.update({
      where: {
        id: product.id,
      },
      data,
    });
  }
  public async find(id: string): Promise<Product | null> {
    const product = await this.repository.product.findUnique({ where: { id } });
    return !product
      ? null
      : Product.createFullProduct(
          product.id,
          product.name,
          product.price,
          product.quantity
        );
  }
}
