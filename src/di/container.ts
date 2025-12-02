import { container } from "tsyringe";
import express from "express";
import { prisma } from "../util/prisma.util";
import { ProductServiceImplementation } from "../services/product/implementation/product.service.implementation";
import { ProductService } from "../services/product/product.service";
import { ProductRepositoryPrisma } from "../repositories/product/prisma/product.repository";
import { ProductRepository } from "../repositories/product/product.repositorie";

const app = express();
app.use(express.json());
container.register("ExpressApp", { useValue: app });
container.register("PrismaKey", { useValue: prisma });

container.register<ProductService>("ProductService", {
  useClass: ProductServiceImplementation,
});
container.register<ProductRepository>("ProductRepository", {
  useClass: ProductRepositoryPrisma,
});
