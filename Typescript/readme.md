| Type | Use Case |
| :-- | :-- |
| Intersection | Combine multiple types into one. |
| Union | Handle a value that can belong to multiple types. |
| Type Guards | Safely narrow down types by checking properties or conditions. |
| Mapped Types | Transform properties of types dynamically. |
| Conditional Types | Create types based on logic or conditions. |
| Utility Types | Simplify common transformations (e.g., Partial, Pick, etc.). |
| Template Literal | Enforce specific string patterns as types. |
| Keyof/Indexed Access | Work with keys and values of objects dynamically. |
| Infer | Automatically extract and infer types from types. |
| Discriminated Union | Safely work with union types that share common discriminants. |
| Generics | Build reusable, strongly typed functions/components. |

Summary of Utility types:

| Utility Type | Description |
| :-- | :-- |
| Partial<T> | Makes all properties of T optional. |
| Required<T> | Makes all properties of T mandatory. |
| Readonly<T> | Makes all properties of T immutable. |
| Pick<T, K> | Creates a subset by picking specific properties K from T. |
| Omit<T, K> | Removes specific properties K from T. |
| Record<K, T> | Creates a type with keys K mapped to values of type T. |
| Exclude<T, U> | Removes types in U from T. |
| Extract<T, U> | Extracts common types shared between T and U. |
| NonNullable<T> | Removes null and undefined from type T. |
| Parameters<T> | Extracts the parameter types of a function T as a tuple. |
| ReturnType<T> | Extracts the return type of a function T. |
| InstanceType<T> | Extracts the type of an instance from a class constructor T. |
| ThisType<T> | Defines the this type to be used inside objects or functions. |