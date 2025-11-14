interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void; // method returning void
}

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

const myCar = new Car("Volkswagen", "POLO", 2020);

myCar.start();
