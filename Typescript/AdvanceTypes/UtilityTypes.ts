/*
Partial<T>: Makes all properties of T optional.
Required<T>: Makes all properties of T required.
Readonly<T>: Makes all properties of T read-only.
Pick<T, K>: Extracts a subset of properties from T.
Omit<T, K>: Excludes a subset of properties from T.
Record<K, T>: Creates a type with a set of keys K mapped to type T.
ReturnType<T>: Extracts the return type of a function.
*/

type Person = {
  name: string;
  age: number;
  address: string;
};

// Partial: All properties are optional
type PartialPerson = Partial<Person>;

// Pick: Only selects 'name' and 'age'
type PickedPerson = Pick<Person, 'name' | 'age'>;

// Omit: Excludes 'address'
type WithoutAddress = Omit<Person, 'address'>;

type User = {
  id?: number;
  name?: string;
  email?: string;
};

let user: Required<User> = {
  id: 1,       // All properties are now required.
  name: "John",
  email: "john@example.com",
};

type User2 = {
  id: number;
  name: string;
};

const user2: Readonly<User2> = {
  id: 1,
  name: "John",
};

// user.name = "Jane"; // Error: name is read-only.

type Role2 = "admin" | "editor" | "viewer";

type Permissions2 = Record<Role2, boolean>;

const userPermissions2: Permissions2 = {
  admin: true,
  editor: false,
  viewer: true,
};


type AllRoles = "admin" | "editor" | "viewer";
type AdminOnlyRoles = Exclude<AllRoles, "viewer">; // "admin" | "editor"

const role: AdminOnlyRoles = "admin"; // Viewer excluded.

type AllRoles2 = "admin" | "editor" | "viewer";
type CommonRoles = Extract<AllRoles2, "viewer" | "editor">; // "editor" | "viewer"

const role2: CommonRoles = "editor"; // Editors and viewers only allowed.

type User3 = {
  name: string | undefined | null;
};

type SafeUser = NonNullable<User3['name']>; // string

const userName: SafeUser = "John"; // Can't be null or undefined.

function greet(name: string, age: number): string {
  return `Hello, my name is ${name} and I am ${age} years old.`;
}

type GreetParams = Parameters<typeof greet>; // [string, number]

const params: GreetParams = ["John", 30]; // Matches the extracted parameter types.

function greetMe(name: string, age: number): string {
  return `Hello, my name is ${name} and I am ${age} years old.`;
}

type GreetReturn = ReturnType<typeof greetMe>; // string

const response: GreetReturn = "Hello!"; // Matches the extracted return type.

class Person5 {
  constructor(public name: string, public age: number) {}
}

type PersonInstance = InstanceType<typeof Person5>;

const person5: PersonInstance = new Person5("John", 30);

