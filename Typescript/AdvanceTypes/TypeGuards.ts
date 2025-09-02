type Animal = {
  name: string;
};

type Dog = Animal & {
  bark: () => void;
};

type Cat = Animal & {
  meow: () => void;
};

function speak(animal: Dog | Cat) {
  if ('bark' in animal) {
    animal.bark();
  } else if ('meow' in animal) {
    animal.meow();
  }
}