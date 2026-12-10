/* 
Objects - არის მონაცემების ერთობლიობა, სადაც ვინახავთ ინფორმაციას კონკრეტული ნივთის ან ადამიანის შესახებ. ვიყენებთ property-value წყვილს.

*/

// მაგ: 1

// let fasterShip = {
//   'Fuel Type': 'Turbo Fuel',
//   color: 'silver'
// };

// // Using Dot notation
// console.log(fasterShip.color);

// // Using  Bracket notation
// console.log(fasterShip['Fuel Type']);


// // მაგ: 2

// let student = {
//     name: 'Nika',
//     age: 17,
//     city: 'Tbilisi'
// };

// // 1. Dot notation — შეცვლა

// student.name = 'Giorgi';
// student.age = 18;

// // 2. Bracket notation — შეცვლა

// student['city'] = 'Batumi';
// student['age'] = 19;


// // მაგ: 3

// let car = {
//     brand: 'BMW',
//     model: 'M4'
// };

// // 1. Dot notation — დამატება

// car.color = 'black';
// car.year = 2024;

// // 2. Bracket notation — დამატება

// car['max speed'] = 300;
// car['fuel type'] = 'Petrol';

// // მაგ: 4

// let car = {
//     brand: 'BMW',
//     model: 'M4',
//     color: 'black',
//     year: 2024
// };

// //  1. Dot notation — წაშლა
// delete car.color;

// // 2. Bracket notation — წაშლა
// delete car['year'];


// 1)

let myInfo = {
    name : 'Mariam',
    surname: 'Goloshvili',
    age: 15,
    languages: ['English', 'Georgian', 'Rassian']
}

console.log(myInfo.name);
console.log(myInfo.surname);
console.log(myInfo.age);
console.log(myInfo.languages);

// 2)

let Java = {
    yearOfRelease: 1996,
    developer: 'James Gosling',
    users: '9 million'
}

Java.surveyParticipation = '29.4% '
Java['EnterpriseAdoption'] = '500 companies '
delete Java['users']

console.log(Java)

// 3)

let MotorCycle = {
    model: 'BSA',
    name: 'Dark bikes',
    price: 500
};

MotorCycle.name = 'Sport bikes';
MotorCycle.price = 700;
MotorCycle.horsePower = 120;

delete MotorCycle.price;

console.log(MotorCycle);