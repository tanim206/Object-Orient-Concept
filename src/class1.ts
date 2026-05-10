// oop - class >>>> object

// class Animal {
//   name: string;
//   sound: string;
//   animalIdNumber: number;

//   constructor(name: string, sound: string, animalIdNumber: number) {
//     this.name = name;
//     this.sound = sound;
//     this.animalIdNumber = animalIdNumber;
//   }

//   makeSound() {
//     console.log(`${this.name} -> animal ar sound oilo -> ${this.sound} `);
//   }
// }

// const cat = new Animal("Cat", "Miew Miew", 2323);
// // console.log(cat)
// cat.makeSound();

// perameter property --->

class Animal {
  constructor(
    public name: string,
    public sound: string,
    public animalIdNumber: number,
  ) {}

  makeSound() {
    console.log(`${this.name} -> animal ar sound oilo -> ${this.sound} `);
  }
}

const cat = new Animal("Cat", "Miew Miew", 2323);
// console.log(cat)
cat.makeSound();
