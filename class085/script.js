// /*

// მეთოდები არის ქმედებები, რომელთა შესრულებაც შესაძლებელია ობიექტებზე.
// მეთოდები არის ფუნქციები, რომლებიც შენახულია თვისებების მნიშვნელობების სახით.

// */



// console.log('hello')//გამოაქვს უბრალოდ
// console.error('this is error') //გამოაქვს ერორის სახით 

// // console - ობიექტი 
// // .log, .error - მეთოდები

// // hello() -  function
// // x.toUpperCase - method

// const person = {
//   firstName: 'John',
//   lastName: 'Doe',
//   age: 50,

//   // method using function keyword
//   fullName: function() {
//     return this.firstName + ' ' + this.lastName;
//   },
//   // method without using function keyword
//   ageInOneYear(){
//     return 51
//   }
// };

// console.log(person.fullName())
// console.log(person.ageInOneYear())

// //  object ში შეგვიძლია ჩავაშენოთ  სხვა object მის გამოსაძახებლად cheining

// const spaceship = {
//   telescope: {
//     yearBuilt: 2018,
//     model: '91031-XLT',
//     focalLength: 2032 
//   },
//   crew: {
//     captain: { 
//       name: 'Sandra', 
//       degree: 'Computer Engineering', 
//       encourageTeam() { console.log('We got this!') } 
//     }
//   },
//   engine: {
//     model: 'Nimbus2000'
//   },
//   nanoelectronics: {
//     computer: {
//       terabytes: 100,
//       monitors: 'HD'
//     },
//     'back-up': {
//       battery: 'Lithium',
//       terabytes: 50
//     }
//   }
// }; 
// // firstobject / 2 object/ 3 object/ რასაც ვიძახებთ key
// spaceship.nanoelectronics['back-up'].battery;


// // მაგ:

// let phone = {
//   iphone : {
//     model : '18 pro',
//     betteryLife : 97,
//     new : true,
//     call(){
//       console.log('i have called')
//     }
//   }, 

//   android : {
//     model : 'samsung',
//     batteryLife : 55,
//     new : false,
//     restart() {
//       console.log(`phone is restarting`) 
//     }
//   }
// }

// console.log(phone.iphone.betteryLife)
// phone.iphone.call()
// phone.android.restart()

// ............... CW 85 ...............


// 1)

let myInfo = {
  name : 'Mariam',
  age : 15,
  hobbies :  ['Reading', 'leasining to music'],
  greet(){
    console.log('hi this is my info object')
  }
}

myInfo.greet()

// 2) შექმენით ობიექტი car. შიგნით ჩააშენეთ სამი ობიექტი: Mercedes, BMW, Porsche. თითოეულს უნდა ჰქონდეს color, year, engine კუთვნილებები. Mercedes ობიექტში ჩააშენეთ model ობიექტი და მას გაუწერეთ  color, year, engine კუთვნილებები, ასევე მას დაუმატეთ displayInfo მეთოდი. bmw-ს დაუმატეთ displayHP და porsche-ს checkIssues. car-იდან მისი ყველა ობიექტის ყველა კუთვნილება/მეთოდი დაბეჭდეთ კონსოლში.

let car = {
  Mercedes : {
    color : 'blue',
    year : 2020,
    engine: '222d',
    model : {
      color : 'blue',
      year: 2022,
      engine: '222d'
    },
    displayInfo() {
      return 'year 2020, color blue'
    }
  },

  BMW : {
    color : 'black',
    year : 2001,
    engine : '235',
    displayHP(){
      return '13243'
    }
  },

  Porsche : {
    color : 'black',
    year : 2001,
    engine : '235',
    checkIssues() {
      return 'none'
    }
  }
  
}

console.log(car.Mercedes.color, car.Mercedes.year, car.Mercedes.model, car.model.displayInfo());
console.log(car.BMW.color, car.BMW.year, car.BMW.model, car.BMW.displayHP());
console.log(car.Porsche.color, car.Porsche.year, car.Porsche.model, car.Porsche.checkIssues());