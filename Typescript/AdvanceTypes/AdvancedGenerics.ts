function identity<T>(value: T): T {
  return value;
}

// Constraint Example:
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

getLength([1, 2, 3]); // 3
getLength("Hello");   // 5