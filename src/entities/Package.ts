import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";

interface PackageOption {
  id: string;
  cost: number | string;
  count: number | string;
}

export interface IPackage extends IBaseEntity {
  name: string;
  options: PackageOption[];
}

export class Package extends BaseEntity {
  name: string;
  options: PackageOption[];

  constructor({ name, options, ...baseEntity }: IPackage) {
    super(baseEntity);
    this.name = name;
    this.options = options;
  }

  public get totalCount(): number {
    return this.options.reduce((sum, option) => sum + (option.count as number), 0);
  }

  static of(packageData: IPackage): Package {
    return new Package(packageData);
  }

  static dto(packageData: any): IPackage {
    return {
      ...packageData,
      options: packageData.options.map(({ cost, count }: PackageOption) => ({
        cost: parseFloat(cost as string),
        count: parseFloat(count as string),
      })),
    };
  }
}
