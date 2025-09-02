type Person2 = {
  name: string;
  age: number;
};

type PersonKeys = keyof Person; // "name" | "age"

type NameType = Person2['name']; // string