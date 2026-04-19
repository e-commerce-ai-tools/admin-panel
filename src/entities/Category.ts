import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";

export interface ICategory extends IBaseEntity {
  name: string;
  isHidden: boolean;
  isAssigned?: boolean;
}

export class Category extends BaseEntity implements ICategory {
  name: string;
  isAssigned?: boolean;
  isHidden: boolean;

  constructor({ name, isAssigned, isHidden, ...baseEntity }: ICategory) {
    super(baseEntity);
    this.name = name;
    this.isAssigned = isAssigned;
    this.isHidden = isHidden;
  }

  static of(category: ICategory): Category {
    return new Category(category);
  }
}
