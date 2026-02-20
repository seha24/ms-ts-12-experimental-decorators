//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 147. A First Class Decorator

// function Logger(constructor: Function) {
//   console.log('Logging...');
//   console.log(constructor);
// }

// @Logger
// class Person {
//   name = 'John Marston';
//   constructor() {
//     console.log('Creating person object...');
//   }
// }

// const person = new Person();
// console.log(person);

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 148. Working with Decorator Factories

function Logger(logString: string) {
  return function (constructor: Function) {
    // console.log('Logging...');
    console.log(logString);
    console.log(constructor);
  };
}

@Logger('LOGGIN - Person')
class Person {
  name = 'John Marston';
  constructor() {
    console.log('Creating person object...');
  }
}

const person = new Person();
console.log(person);
