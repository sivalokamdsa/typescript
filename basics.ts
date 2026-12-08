let myName: string = "Siva";

let numberOfWheels: number = 4;

let isStudent: boolean = false;

type Address = {
  state: string;
  city: string;
  country: string;
};

type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address?: Address;
};

let person1: Person = {
  name: "Siva",
  age: 40,
  isStudent: true,
};

let person2: Person = {
  name: "Krishna",
  age: 30,
  isStudent: false,
  address: {
    state: "Telangana",
    city: "Hyderabad",
    country: "India",
  },
};

let people: Person[] = [person1, person2];
