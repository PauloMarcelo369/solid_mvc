import "reflect-metadata";
import env from "dotenv";
env.config();
import "./di/container";
import { ProductController } from "./api/express/controllers/product.controller";
import { ApiExpress } from "./api/api";
import { container } from "tsyringe";

function main() {
  const api = container.resolve(ApiExpress);
  const productController = container.resolve(ProductController);
  api.addGetRoute("/products", productController.list);
  api.addPostRoute("/products", productController.create);
  api.addPostRoute("/products/buy", productController.buy);
  api.addPostRoute("/products/sell", productController.sell);
  api.runServer(Number(process.env.PORT));
}

main();
