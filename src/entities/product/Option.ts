export interface IOption {
  id: string;
  name: string;
  warehouse: number;
}

export class Option implements IOption {
  id: string;
  name: string;
  warehouse: number;

  constructor({ id, name, warehouse = 0 }: IOption) {
    this.id = id;
    this.name = name;
    this.warehouse = warehouse;
  }

  get count() {
    return this.warehouse;
  }

  static of(data: IOption) {
    return new Option(data);
  }
}
