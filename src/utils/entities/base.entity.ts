export interface IBaseEntity {
  id: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export class BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  constructor({ id, createdAt, updatedAt }: IBaseEntity) {
    this.id = id;
    this.createdAt = new Date(createdAt);
    this.updatedAt = new Date(updatedAt);
  }

  static of(entity: IBaseEntity): BaseEntity {
    return new BaseEntity(entity);
  }

  static plain(base?: BaseEntity): IBaseEntity | {} {
    return base
      ? {
          id: base.id,
          createdAt: base.createdAt,
          updatedAt: base.updatedAt,
        }
      : {};
  }
}
