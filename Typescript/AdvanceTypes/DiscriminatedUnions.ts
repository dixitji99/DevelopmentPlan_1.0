type Square = {
  shape: "square";
  size: number;
};

type Circle = {
  shape: "circle";
  radius: number;
};

type Shape = Square | Circle;

function getArea(shape: Shape): number {
  if (shape.shape === "square") {
    return shape.size * shape.size;
  } else if (shape.shape === "circle") {
    return Math.PI * shape.radius * shape.radius;
  }
  return 0;
}