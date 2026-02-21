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

function Logger(logString: string) {
  console.log('-----------------------LOGGER FACTORY');
  return function (constructor: Function) {
    // console.log('Logging...');
    console.log('--------------', logString);
    console.log(constructor);
  };
}

function withTemplate(template: string, hookId: string) {
  console.log('-----------------------TEMPLATE FACTORY');
  return function <T extends { new (...args: any[]): { name: string } }>(originalConstructor: T) {
    return class extends originalConstructor {
      constructor(...args: any[]) {
        super(...args);
        console.log('--------------Rendering template');
        const hookEl = document.getElementById(hookId)!;
        if (hookEl && template) {
          hookEl.innerHTML = template;
          hookEl.querySelector('h1')!.textContent = this.name;
        }
      }
    };
  };
}

@Logger('LOGGIN - Person')
@withTemplate('<h1>My person object</h1>', 'app')
class Person {
  name = 'Rick Grimes';
  constructor() {
    console.log('Creating person object...');
  }
}

// const person = new Person();
// console.log(person);

const person = new Person();
console.log(person);

function Log(target: any, propertyName: string | symbol) {
  console.log('----------Property decorator!----------');
  console.log(target);
  console.log(propertyName);
}

function Log2(target: any, name: string, descriptor: PropertyDescriptor) {
  console.log('----------Accessor decorator!----------');
  console.log('---------target:', target);
  console.log('---------name:', name);
  console.log('---------descriptor:', descriptor);
}

function Log3(target: any, name: string | symbol, descriptor: PropertyDescriptor) {
  console.log('----------Method decorator!----------');
  console.log('---------target:', target);
  console.log('---------name:', name);
  console.log('---------descriptor:', descriptor);
}

function Log4(target: any, name: string | symbol, position: number) {
  console.log('----------Parameter decorator!----------');
  console.log('---------target:', target);
  console.log('---------name:', name);
  console.log('---------position:', position);
}

class Product {
  @Log
  title: string;
  private _price: number;

  @Log2
  set price(val: number) {
    if (val > 0) {
      this._price = val;
    } else {
      throw new Error('Invalid price — should be positive!');
    }
  }

  constructor(t: string, p: number) {
    this.title = t;
    this._price = p;
  }

  @Log3
  getPriceWithTax(@Log4 tax: number) {
    this._price * (1 + tax);
  }
}

function Autobind(target: any, methodName: string | symbol, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  const adjustedDescriptor: PropertyDescriptor = {
    configurable: true,
    enumerable: false,
    get() {
      const boundFn = originalMethod.bind(this);
      // const boundFn = originalMethod; //if we remove .bind(this) we get undefined again
      return boundFn;
    },
  };
  return adjustedDescriptor;
}

class Printer {
  message = 'This works!';

  @Autobind
  showMessage() {
    console.log(this.message);
  }
}

const p = new Printer();
p.showMessage();

const button = document.querySelector('button')!;
// button?.addEventListener('click', p.showMessage);          //we get undefined without @Autobind
// button?.addEventListener('click', p.showMessage.bind(p));  //solution without @Autobind

button?.addEventListener('click', p.showMessage);
