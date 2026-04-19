import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";

export interface IClient extends IBaseEntity {
  telegramId: string;
  firstName?: string;
  lastName?: string;
  username?: string;
}

export class Client extends BaseEntity {
  telegramId: string;
  firstName?: string;
  lastName?: string;
  username?: string;

  constructor({ telegramId, firstName, lastName, username, ...baseEntity }: IClient) {
    super(baseEntity);
    this.telegramId = telegramId;
    this.firstName = firstName;
    this.lastName = lastName;
    this.username = username;
  }

  get fullName(): string | undefined {
    if (this.firstName && this.lastName) {
      return `${this.firstName} ${this.lastName}`;
    }

    if (this.firstName) {
      return this.firstName;
    }

    if (this.lastName) {
      return this.lastName;
    }

    return undefined;
  }

  static of(client: IClient): Client {
    return new Client(client);
  }
}
