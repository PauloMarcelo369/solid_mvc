import { Request, Response } from "express";
import { prisma } from "../../../util/prisma.util";
import type { ProductService } from "../../../services/product/product.service";
import { ProductRepositoryPrisma } from "../../../repositories/product/prisma/product.repository";
import { ProductServiceImplementation } from "../../../services/product/implementation/product.service.implementation";
import { autoInjectable, injectable, inject } from "tsyringe";

@injectable()
export class ProductController {
  public constructor(
    @inject("ProductService") readonly productService?: ProductService
  ) {}

  private getProductService = (): ProductService => {
    if (!this.productService)
      throw new Error("Serviço de produtos indisponível!");
    return this.productService;
  };

  public create = async (request: Request, response: Response) => {
    try {
      const { name, price } = request.body;
      const product = await this.getProductService().create(name, price);
      response.status(201).json(product);
    } catch (error: any) {
      response.status(400).json({ message: error.message });
    }
  };

  public list = async (request: Request, response: Response) => {
    try {
      const output = await this.getProductService().list();
      response.status(200).json(output);
    } catch (error: any) {
      response.status(404).json({ message: error.message });
    }
  };

  public buy = async (request: Request, response: Response) => {
    try {
      const { id, amount } = request.body;

      const output = await this.getProductService().buy(id, amount);
      response.status(200).json(output);
    } catch (error: any) {
      response.status(404).json({ message: error.message });
    }
  };

  public sell = async (request: Request, response: Response) => {
    try {
      const { id, amount } = request.body;
      const output = await this.getProductService().sell(id, amount);
      response.status(200).json(output);
    } catch (error: any) {
      response.status(404).json({ message: error.message });
    }
  };
}
