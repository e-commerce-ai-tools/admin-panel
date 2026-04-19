export default class Optional<Type> {
  private constructor(private readonly value: Type) {}

  isPresent(): boolean {
    return !this.isEmpty();
  }

  isEmpty(): boolean {
    return !this.value;
  }

  getOrElseThrow(err: any): Type {
    if (this.isPresent()) {
      return this.value;
    }

    throw err;
  }

  getOrDefaultValue(defaultValue: Type): Type {
    return this.value || defaultValue;
  }

  get(): Type {
    return this.value;
  }

  map<ReturnedType>(
    callback: (value: Type) => ReturnedType,
  ): Optional<undefined | ReturnedType> {
    return this.isPresent()
      ? Optional.of(callback(this.value as Type))
      : Optional.empty();
  }

  filter(callback: (value: Type) => boolean): Optional<Type | undefined> {
    return this.isPresent() && callback(this.value) ? this : Optional.empty();
  }

  static of<Type>(value: Type) {
    return new Optional(value);
  }

  static empty() {
    return new Optional(undefined);
  }
}
