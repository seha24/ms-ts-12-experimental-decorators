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

// function Logger(logString: string) {
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log(logString);
//     console.log(constructor);
//   };
// }

// @Logger('LOGGIN - Person')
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
//---------------------- 149. Building More Useful Decorators

//--1
// function Logger(logString: string) {
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log(logString);
//     console.log(constructor);
//   };
// }

// function withTemplate(template: string, hookId: string) {
//   return function (_: Function) {
//     const hookEl = document.getElementById(hookId)!;
//     if (hookEl && template) {
//       hookEl.innerHTML = template;
//     }
//   };
// }

// // @Logger('LOGGIN - Person')
// @withTemplate('<h1>My person object</h1>', 'app')
// class Person {
//   name = 'John Marston';
//   constructor() {
//     console.log('Creating person object...');
//   }
// }

// const person = new Person();
// console.log(person);

//---2
// function Logger(logString: string) {
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log(logString);
//     console.log(constructor);
//   };
// }

// function withTemplate(template: string, hookId: string) {
//   return function (constructor: any) {
//     const hookEl = document.getElementById(hookId)!;
//     const p = new constructor();

//     if (hookEl && template) {
//       hookEl.innerHTML = template;
//       hookEl.querySelector('h1')!.textContent = p.name;
//     }
//   };
// }

// // @Logger('LOGGIN - Person')
// @withTemplate('<h1>My person object</h1>', 'app')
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
//---------------------- 150. Adding Multiple Decorators

// function Logger(logString: string) {
//   console.log('-----------------------LOGGER FACTORY');
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log('--------------', logString);
//     console.log(constructor);
//   };
// }

// function withTemplate(template: string, hookId: string) {
//   console.log('-----------------------TEMPLATE FACTORY');
//   return function (constructor: any) {
//     console.log('--------------Rendering template');

//     const hookEl = document.getElementById(hookId)!;
//     const p = new constructor();

//     if (hookEl && template) {
//       hookEl.innerHTML = template;
//       hookEl.querySelector('h1')!.textContent = p.name;
//     }
//   };
// }

// @Logger('LOGGIN - Person')
// @withTemplate('<h1>My person object</h1>', 'app')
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
//---------------------- 151. Diving into Property Decorators

//----------1 (same as 150)
// function Logger(logString: string) {
//   console.log('-----------------------LOGGER FACTORY');
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log('--------------', logString);
//     console.log(constructor);
//   };
// }

// function withTemplate(template: string, hookId: string) {
//   console.log('-----------------------TEMPLATE FACTORY');
//   return function (constructor: any) {
//     console.log('--------------Rendering template');

//     const hookEl = document.getElementById(hookId)!;
//     const p = new constructor();

//     if (hookEl && template) {
//       hookEl.innerHTML = template;
//       hookEl.querySelector('h1')!.textContent = p.name;
//     }
//   };
// }

// @Logger('LOGGIN - Person')
// @withTemplate('<h1>My person object</h1>', 'app')
// class Person {
//   name = 'John Marston';
//   constructor() {
//     console.log('Creating person object...');
//   }
// }

// const person = new Person();
// console.log(person);

//----------2 (151)
// function Log(target: any, propertyName: string | symbol) {
//   console.log('----------Property decorator----------');
//   console.log(target);
//   console.log(propertyName);
// }

// class Product {
//   @Log
//   title: string;
//   private _price: number;

//   set price(val: number) {
//     if (val > 0) {
//       this._price = val;
//     } else {
//       throw new Error('Invalid price — should be positive!');
//     }
//   }

//   constructor(t: string, p: number) {
//     this.title = t;
//     this._price = p;
//   }

//   getPriceWithTax(tax: number) {
//     this._price * (1 + tax);
//   }
// }

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 152. Accessor & Parameter Decorators

// function Log(target: any, propertyName: string | symbol) {
//   console.log('----------Property decorator!----------');
//   console.log(target);
//   console.log(propertyName);
// }

// function Log2(target: any, name: string, descriptor: PropertyDescriptor) {
//   console.log('----------Accessor decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------descriptor:', descriptor);
// }

// function Log3(target: any, name: string | symbol, descriptor: PropertyDescriptor) {
//   console.log('----------Method decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------descriptor:', descriptor);
// }

// function Log4(target: any, name: string | symbol, position: number) {
//   console.log('----------Parameter decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------position:', position);
// }

// class Product {
//   @Log
//   title: string;
//   private _price: number;

//   @Log2
//   set price(val: number) {
//     if (val > 0) {
//       this._price = val;
//     } else {
//       throw new Error('Invalid price — should be positive!');
//     }
//   }

//   constructor(t: string, p: number) {
//     this.title = t;
//     this._price = p;
//   }

//   @Log3
//   getPriceWithTax(@Log4 tax: number) {
//     this._price * (1 + tax);
//   }
// }

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 153. When Do Decorators Execute
//---------------------- 154. Returning (and changing) a Class in a Class Decorator

// function Logger(logString: string) {
//   console.log('-----------------------LOGGER FACTORY');
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log('--------------', logString);
//     console.log(constructor);
//   };
// }

// function withTemplate(template: string, hookId: string) {
//   console.log('-----------------------TEMPLATE FACTORY');
//   return function <T extends { new (...args: any[]): { name: string } }>(originalConstructor: T) {
//     return class extends originalConstructor {
//       // constructor(..._: any[]) { //comment this
//       // constructor(...args: any[]) { // or comment this
//       constructor(...args: any[]) {
//         super(...args);
//         console.log('--------------Rendering template');
//         const hookEl = document.getElementById(hookId)!;
//         if (hookEl && template) {
//           hookEl.innerHTML = template;
//           hookEl.querySelector('h1')!.textContent = this.name;
//         }
//       }
//     };
//   };
// }

// @Logger('LOGGIN - Person')
// @withTemplate('<h1>My person object</h1>', 'app')
// class Person {
//   name = 'John Marston';
//   constructor() {
//     console.log('Creating person object...');
//   }
// }

// // const person = new Person();
// // console.log(person);

// const person = new Person();
// console.log(person);

// function Log(target: any, propertyName: string | symbol) {
//   console.log('----------Property decorator!----------');
//   console.log(target);
//   console.log(propertyName);
// }

// function Log2(target: any, name: string, descriptor: PropertyDescriptor) {
//   console.log('----------Accessor decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------descriptor:', descriptor);
// }

// function Log3(target: any, name: string | symbol, descriptor: PropertyDescriptor) {
//   console.log('----------Method decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------descriptor:', descriptor);
// }

// function Log4(target: any, name: string | symbol, position: number) {
//   console.log('----------Parameter decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------position:', position);
// }

// class Product {
//   @Log
//   title: string;
//   private _price: number;

//   @Log2
//   set price(val: number) {
//     if (val > 0) {
//       this._price = val;
//     } else {
//       throw new Error('Invalid price — should be positive!');
//     }
//   }

//   constructor(t: string, p: number) {
//     this.title = t;
//     this._price = p;
//   }

//   @Log3
//   getPriceWithTax(@Log4 tax: number) {
//     this._price * (1 + tax);
//   }
// }

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 155. Other Decorator Return Types

// function Logger(logString: string) {
//   console.log('-----------------------LOGGER FACTORY');
//   return function (constructor: Function) {
//     // console.log('Logging...');
//     console.log('--------------', logString);
//     console.log(constructor);
//   };
// }

// function withTemplate(template: string, hookId: string) {
//   console.log('-----------------------TEMPLATE FACTORY');
//   return function <T extends { new (...args: any[]): { name: string } }>(originalConstructor: T) {
//     return class extends originalConstructor {
//       constructor(...args: any[]) {
//         super(...args);
//         console.log('--------------Rendering template');
//         const hookEl = document.getElementById(hookId)!;
//         if (hookEl && template) {
//           hookEl.innerHTML = template;
//           hookEl.querySelector('h1')!.textContent = this.name;
//         }
//       }
//     };
//   };
// }

// @Logger('LOGGIN - Person')
// @withTemplate('<h1>My person object</h1>', 'app')
// class Person {
//   name = 'Rick Grimes';
//   constructor() {
//     console.log('Creating person object...');
//   }
// }

// // const person = new Person();
// // console.log(person);

// const person = new Person();
// console.log(person);

// function Log(target: any, propertyName: string | symbol) {
//   console.log('----------Property decorator!----------');
//   console.log(target);
//   console.log(propertyName);
// }

// function Log2(target: any, name: string, descriptor: PropertyDescriptor) {
//   console.log('----------Accessor decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------descriptor:', descriptor);
// }

// function Log3(target: any, name: string | symbol, descriptor: PropertyDescriptor) {
//   console.log('----------Method decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------descriptor:', descriptor);
// }

// function Log4(target: any, name: string | symbol, position: number) {
//   console.log('----------Parameter decorator!----------');
//   console.log('---------target:', target);
//   console.log('---------name:', name);
//   console.log('---------position:', position);
// }

// class Product {
//   @Log
//   title: string;
//   private _price: number;

//   @Log2
//   set price(val: number) {
//     if (val > 0) {
//       this._price = val;
//     } else {
//       throw new Error('Invalid price — should be positive!');
//     }
//   }

//   constructor(t: string, p: number) {
//     this.title = t;
//     this._price = p;
//   }

//   @Log3
//   getPriceWithTax(@Log4 tax: number) {
//     this._price * (1 + tax);
//   }
// }

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 156. Example Creating an Autobind Decorator

// function Autobind(target: any, methodName: string | symbol, descriptor: PropertyDescriptor) {
//   const originalMethod = descriptor.value;
//   const adjustedDescriptor: PropertyDescriptor = {
//     configurable: true,
//     enumerable: false,
//     get() {
//       const boundFn = originalMethod.bind(this);
//       // const boundFn = originalMethod; //if we remove .bind(this) we get undefined again
//       return boundFn;
//     },
//   };
//   return adjustedDescriptor;
// }

// class Printer {
//   message = 'This works!';

//   @Autobind
//   showMessage() {
//     console.log(this.message);
//   }
// }

// const p = new Printer();
// p.showMessage();

// const button = document.querySelector('button')!;
// // button?.addEventListener('click', p.showMessage);          //we get undefined without @Autobind
// // button?.addEventListener('click', p.showMessage.bind(p));  //solution without @Autobind

// button?.addEventListener('click', p.showMessage);

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 157. Validation with Decorators First Steps  (unfinished with errors)

// function Required() {}

// function PositiveNumber() {}

// function validate(obj: object) {}

// class Course {
//   // @Required
//   title: string;

//   // @PositiveNumber
//   price: number;

//   constructor(t: string, p: number) {
//     this.title = t;
//     this.price = p;
//   }
// }

// const courseForm = document.querySelector('form')!;
// courseForm.addEventListener('submit', (event) => {
//   event.preventDefault();

//   const titleEl = document.getElementById('title') as HTMLInputElement;
//   const priceEl = document.getElementById('price') as HTMLInputElement;

//   const title = titleEl.value;
//   const price = +priceEl.value;

//   const createdCourse = new Course(title, price);
//   console.log(createdCourse);
// });

//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------
//---------------------- 158. Validation with Decorators Finished

//---1 (works but need modification, because after the "first" switch it returns and give true
// we also need to add this : ...registeredValidators[target.constructor.name], to keep the property already existing in the array and not overriding them

// interface ValidatorConfig {
//   [property: string]: {
//     [validatableProp: string]: string[]; // ['required', 'positive']
//   };
// }
// const registeredValidators: ValidatorConfig = {};

// function Required(target: any, propName: string) {
//   registeredValidators[target.constructor.name] = { [propName]: ['required'] }; //naive approach because it override what alreafy exist in the array
// }

// function PositiveNumber(target: any, propName: string) {
//   registeredValidators[target.constructor.name] = { [propName]: ['positive'] };
// }

// function validate(obj: any) {
//   const objValidatorConfig = registeredValidators[obj.constructor.name];

//   if (!objValidatorConfig) {
//     return true;
//   }

//   for (const prop in objValidatorConfig) {
//     for (const validator of objValidatorConfig[prop]!) {
//       switch (validator) {
//         case 'required':
//           return !!obj[prop];
//         case 'positive':
//           return obj[prop] > 0;
//       }
//     }
//   }

//   return true;
// }

// class Course {
//   @Required
//   title: string;

//   @PositiveNumber
//   price: number;

//   constructor(t: string, p: number) {
//     this.title = t;
//     this.price = p;
//   }
// }

// const courseForm = document.querySelector('form')!;
// courseForm.addEventListener('submit', (event) => {
//   event.preventDefault();

//   const titleEl = document.getElementById('title') as HTMLInputElement;
//   const priceEl = document.getElementById('price') as HTMLInputElement;

//   const title = titleEl.value;
//   const price = +priceEl.value;

//   const createdCourse = new Course(title, price);

//   if (!validate(createdCourse)) {
//     alert('Invalid input, please try again!');
//     return;
//   }

//   console.log(createdCourse);
// });

//---2
interface ValidatorConfig {
  [property: string]: {
    [validatableProp: string]: string[]; // ['required', 'positive']
  };
}
const registeredValidators: ValidatorConfig = {};

function Required(target: any, propName: string) {
  registeredValidators[target.constructor.name] = {
    //
    ...registeredValidators[target.constructor.name],
    [propName]: ['required'],
  }; //naive approach because it override what already exist in the array
}

function PositiveNumber(target: any, propName: string) {
  registeredValidators[target.constructor.name] = {
    //
    ...registeredValidators[target.constructor.name],
    [propName]: ['positive'],
  };
}

function validate(obj: any) {
  const objValidatorConfig = registeredValidators[obj.constructor.name];

  if (!objValidatorConfig) {
    return true;
  }

  let isValid = true;
  for (const prop in objValidatorConfig) {
    // console.log(prop);
    for (const validator of objValidatorConfig[prop]!) {
      switch (validator) {
        case 'required':
          isValid = isValid && !!obj[prop];
          break;
        case 'positive':
          isValid = isValid && obj[prop] > 0;
          break;
      }
    }
  }

  return isValid;
}

class Course {
  @Required
  title: string;

  @PositiveNumber
  price: number;

  constructor(t: string, p: number) {
    this.title = t;
    this.price = p;
  }
}

const courseForm = document.querySelector('form')!;
courseForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const titleEl = document.getElementById('title') as HTMLInputElement;
  const priceEl = document.getElementById('price') as HTMLInputElement;

  const title = titleEl.value;
  const price = +priceEl.value;

  const createdCourse = new Course(title, price);

  if (!validate(createdCourse)) {
    alert('Invalid input, please try again!');
    return;
  }

  console.log(createdCourse);
});
