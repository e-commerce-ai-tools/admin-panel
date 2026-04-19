import { IProduct } from "./Product";
import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";
import { IClient } from "./Client";

export enum OrderStatus {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

interface IOrderItem {
  product: IProduct;
  count: number;
  option?: string;
  priceAtOrder: number;
}

class OrderItem {
  product: IProduct;
  count: number;
  option?: string;
  priceAtOrder: number;

  constructor({ product, count, option, priceAtOrder }: IOrderItem) {
    this.product = product;
    this.count = count;
    this.option = option;
    this.priceAtOrder = priceAtOrder;
  }

  static of(option: IOrderItem) {
    return new OrderItem(option);
  }
}

export interface IOrder extends IBaseEntity {
  client: IClient;
  items: IOrderItem[];
  status: OrderStatus;
  totalAmount: number;
  shippingAddress?: string;
  customerNotes?: string;
}

export class Order extends BaseEntity {
  client: IClient;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  shippingAddress?: string;
  customerNotes?: string;

  constructor({
    client,
    items,
    status,
    totalAmount,
    shippingAddress,
    customerNotes,
    ...base
  }: IOrder) {
    super(base);
    this.client = client;
    this.items = items.map(OrderItem.of);
    this.status = status;
    this.totalAmount = totalAmount;
    this.shippingAddress = shippingAddress;
    this.customerNotes = customerNotes;
  }

  static of(order: IOrder): Order {
    return new Order(order);
  }
}
