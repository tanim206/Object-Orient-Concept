// polymerphisom  ---> Bohurupi

class Person {
  getSleep() {
    console.log(`I sleep for 8 hour`);
  }
}
class Student extends Person {
  getSleep() {
    console.log(`I sleep for 7 hour`);
  }
}
class NextLeveldeveloper extends Person {
  getSleep() {
    console.log(`I sleep for 6 hour`);
  }
}

const getSleepHour = (param: Person) => {
  param.getSleep();
};

const person1 = new Person();
const person2 = new Student();
const person3 = new NextLeveldeveloper();

// 2nd exmple

class Shape {
  getArea(): number {
    return 0;
  }
}
class Circle extends Shape {
  radius: number;
  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  getArea(): number {
    const result = Math.PI * this.radius * this.radius;
    return result;
  }
}
class Regtengle extends Shape {
  height: number;
  width: number;
  constructor(height: number, width: number) {
    super();
    this.height = height;
    this.width = width;
  }
  getArea(): number {
    const result = this.height * this.width;
    return result;
  }
}

const getArea = (param: Shape) => {
  console.log(param.getArea());
};

const shape1 = new Shape();
const shape2 = new Circle(4);
const shape3 = new Regtengle(5, 5);

getArea(shape3);
