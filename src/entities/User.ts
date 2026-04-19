import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";

export interface IUser extends IBaseEntity {
  firstName: string;
  lastName: string;
  email: string;
}

export class User extends BaseEntity {
  firstName: string;
  lastName: string;
  email: string;

  constructor({ firstName, lastName, email, ...baseEntity }: IUser) {
    super(baseEntity);
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
  }

  get fullName(): string | null {
    return `${this.firstName} ${this.lastName}`;
  }

  static of(user: IUser): User {
    return new User(user);
  }

  static ofNullable(user?: IUser | null): User | null | undefined {
    return user && this.of(user);
  }
}
