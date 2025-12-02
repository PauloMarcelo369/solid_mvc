import { inject, injectable } from "tsyringe";
import { Product } from "../../../entities/product";
import type { ProductRepository } from "../../../repositories/product/product.repositorie";
import type {
  BuyOutputDto,
  ListOutputDto,
  ProductService,
  SellOutputDto,
  CreateOutputDto,
} from "../product.service";

@injectable()
export class ProductServiceImplementation implements ProductService {
  constructor(
    @inject("ProductRepository") readonly productRepository: ProductRepository
  ) {}

  public async sell(id: string, amount: number): Promise<SellOutputDto> {
    try {
      const product = await this.productRepository.find(id);
      if (!product) {
        throw new Error(`O produto ${id} não foi encontrado!`);
      }

      product.sell(amount);

      await this.productRepository.update(product);

      const output: SellOutputDto = {
        id: product.id,
        balance: product.quantity,
      };

      return output;
    } catch (error: any) {
      throw new Error(`Erro ao tentar retirar do estoque: ${error.message}`);
    }
  }

  public async buy(id: string, amount: number): Promise<BuyOutputDto> {
    try {
      const product = await this.productRepository.find(id);

      if (!product) {
        throw new Error(`O produto ${id} não foi encontrado!`);
      }

      product.buy(amount);

      await this.productRepository.update(product);

      const output: BuyOutputDto = {
        id: product.id,
        balance: product.quantity,
      };

      return output;
    } catch (error: any) {
      throw new Error(`Erro ao tentar comprar produto(s): ${error.message}`);
    }
  }

  public async list(): Promise<ListOutputDto> {
    const products = await this.productRepository.list();
    const output: ListOutputDto = {
      products: products.map((product) => {
        return {
          id: product.id,
          name: product.name,
          price: product.price,
          balance: product.quantity,
        };
      }),
    };
    return output;
  }

  public async create(name: string, price: number): Promise<CreateOutputDto> {
    const product = Product.create(name, price);
    await this.productRepository.save(product);
    return { id: product.id, balance: product.quantity };
  }
}
