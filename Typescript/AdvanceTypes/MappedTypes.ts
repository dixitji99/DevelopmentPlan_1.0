type Person3 = {
  name: string;
  age: number;
};

type Optional<T> = {
  [K in keyof T]?: T[K];
};

type PartialPerson3 = Optional<Person3>;

const person: PartialPerson = {
  name: "John",
}; // Only `name` is specified; `age` is optional.