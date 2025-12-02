export type ProductProps = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export class Product {
  private constructor(readonly props: ProductProps) {}

  public static create(name: string, price: number) {
    return new Product({
      id: crypto.randomUUID().toString(),
      name,
      price,
      quantity: 0,
    });
  }

  public static createFullProduct(
    id: string,
    name: string,
    price: number,
    quantity: number
  ) {
    return new Product({
      id,
      name,
      price,
      quantity,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.id;
  }

  public get price(): number {
    return this.props.price;
  }

  public get quantity(): number {
    return this.props.quantity;
  }

  public buy(amount: number) {
    if (this.props.quantity < amount) {
      throw new Error("O saldo do produto não é suficiente para a venda");
    }
    this.props.quantity -= amount;
  }

  public sell(amount: number) {
    if (this.props.quantity < amount) {
      throw new Error("O saldo do produto não é suficiente para a venda");
    }
    this.props.quantity -= amount;
  }
}
