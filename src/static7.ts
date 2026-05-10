//  static
class Counter {
  static count: number = 0;
  static inCrement() {
    return (Counter.count = Counter.count + 1);
  }
  static deCrement() {
    return (Counter.count = Counter.count - 1);
  }
}

// const intance1 = new Counter();
// console.log(intance1.inCrement());
// console.log(intance1.inCrement());
// console.log(intance1.inCrement());
// const intance2 = new Counter();
// console.log(intance2.inCrement());
// console.log(intance2.inCrement());
// console.log(intance2.inCrement());



// static takay     
console.log(Counter.inCrement());
console.log(Counter.inCrement());
console.log(Counter.inCrement());