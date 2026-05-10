// OOP: Instance of Type Guard / Type Narrowing

class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }

  getSleep(hours: number) {
    console.log(`${this.name} daily ${hours} hours sleeps`);
  }
}

class Student extends Person {
  constructor(name: string) {
    super(name);
  }

  doStudy(hours: number) {
    console.log(`${this.name} studies ${hours} hours daily`);
  }
}

class Teacher extends Person {
  constructor(name: string) {
    super(name);
  }

  takeClass(hours: number) {
    console.log(`${this.name} takes class ${hours} hours daily`);
  }
}

// Type Guards

const isStudent = (user: Person): user is Student => {
  return user instanceof Student;
};

const isTeacher = (user: Person): user is Teacher => {
  return user instanceof Teacher;
};

// Main Function

const getUserInfo = (user: Person) => {
  if (isStudent(user)) {
    user.doStudy(10);
  } else if (isTeacher(user)) {
    user.takeClass(5);
  } else {
    user.getSleep(8);
  }
};

// Instances

const student1 = new Student("Mr. Student");
const teacher1 = new Teacher("Mr. Teacher");
const person1 = new Person("Mr. Person");

// Calls

getUserInfo(student1);
getUserInfo(teacher1);
getUserInfo(person1);