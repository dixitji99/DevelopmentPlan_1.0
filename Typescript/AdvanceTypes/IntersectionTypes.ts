type Person1 = {
  name: string;
  age: number;
};

type Employee = {
  company: string;
  position: string;
};

type WorkingPerson = Person1 & Employee;

const john: WorkingPerson = {
  name: 'John Doe',
  age: 30,
  company: 'TechCorp',
  position: 'Software Engineer',
};