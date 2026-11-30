/*
------------ფუნქციები პარამეტრებით------------

ფუნქციას შეგვიძლია გადავცეთ პარამეტრი, რათა მან მიიღოს ინფორმაცია და გამოიყენოს ფუნქციის შიგნით.

- Parameter — ცვლადი, რომელიც ფუნქციის შექმნისას ფრჩხილებში იწერება.

- Argument — კონკრეტული მნიშვნელობა, რომელსაც ფუნქციის გამოძახებისას გადავცემთ.

- name — პარამეტრია (parameter).

- 'Cole' — არგუმენტია (argument).

ფუნქციას სხვადასხვა არგუმენტით რამდენჯერმე გამოვიძახებთ და სხვადასხვა შედეგს მივიღებთ.

--------------Default Parameter---------------

Default Parameter - არის პარამეტრი, რომელსაც წინასწარ ვანიჭებთ მნიშვნელობას. თუ ფუნქციის გამოძახებისას არგუმენტს არ გადავცემთ, გამოიყენება წინასწარ მინიჭებული მნიშვნელობა.

Helper Function არის ფუნქცია, რომელიც სხვა ფუნქციას ეხმარება კონკრეტული დავალების შესრულებაში.

Function Expressions - ი არის ფუნქციის შექმნის მეთოდი, როდესაც ფუნქციას ვინახავთ ცვლადში.

Arrow Function არის JavaScript-ში ფუნქციის შექმნის უფრო მოკლე ფორმა ის ანონიმური ფუნქციაა
ის ჩვეულებრივი ფუნქციის მსგავსად მუშაობს, იღებს პარამეტრებს, ასრულებს მოქმედებებს და 
საჭიროების შემთხვევაში აბრუნებს შედეგს. აღარ გვიწევს functionის გამოყენება

Concise Body Arrow Functions - როცა ფუნქცია  იღბს 1 არგუმენტს  მაშინ ვიყენებთ 
const  add = d => d + d  ანუ არ გვჭირდება ()- ი 
როცა არ გადავცემთ ან 1ზე მეტი არგუმენტია მაშინ სჭიროა ()
*/ 


// Arrow Function 
// 1)
// const rectangleArea = (width, height) => {
//   let area = width * height;
//   return area;
// };

// // 2)

// const plantNeedsWater = (day) =>{
//   if (day === 'Wednesday') {
//     return true;
//   } else {
//     return false;
//   }
// };


// // Concise Body Arrow Functions

// const plantNeedsWater1 = day => day === 'Wednesday' ? true : false;

// 2)

// const repeatLetters = (str, num) => {
//     let result = '';

//     for (let i = 0; i < str.length; i++) {
//         for (let j = 0; j < num; j++) {
//             result += str[i];
//         }
//     }

//     return result;
// };

// console.log(repeatLetters('lika', 2));
// // 3)
// const getVowels = (str) => {
//     let result = '';

//     for (let i = 0; i < str.length; i++) {
//         if ('aeiou'.includes(str[i].toLowerCase())) {
//             result += str[i];
//         }
//     }

//     return result;
// };

// console.log(getVowels('hello world'));

// // 4)

// const isPalindrome = (str) => {
//     let reversed = '';

//     for (let i = str.length - 1; i >= 0; i--) {
//         reversed += str[i];
//     }

//     return str === reversed;
// };

// console.log(isPalindrome('level'));
// console.log(isPalindrome('hello'));

// // 5)

// const filterNumbers = (arr, limit) => {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] <= limit) {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// };

// console.log(filterNumbers([2, 5, 8, 10, 3], 5));

// // 6)

// const checkString = (arr, str) => {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === str) {
//             return true;
//         }
//     }

//     return false;
// };

// console.log(checkString(['nika', 'lika', 'ana'], 'lika'));
// console.log(checkString(['nika', 'lika', 'ana'], 'gio'));





// let names = ['mari', 'golo', 'rezo'];

// let res = names.forEach((name, index) => {
//     return `${index + 1}. ${name}`;
// });

// console.log(res);




// let list = [1,2,3,4,5];
// list.pop(0)
// console.log(list)

// let names = ["Nika", "Gio", "Mariam", "Ana"];
// names.slice(2);

// console.log(names);



// let arr = [10, 20, 30];

// arr.splice(2, 2, 100);

// console.log(arr);



// person — ობიექტის სახელია.

// { } — ობიექტის აღმნიშვნელია.


// name, surname, age, hobby — თვისებებია (Properties).


// "Nino", "Gogoladze", 15, "Reading" — ამ თვისებების მნიშვნელობებია (Values).


/*
ობიექტი (Object) JavaScript-ში არის მონაცემთა ტიპი, რომლის საშუალებითაც შეგვიძლია ერთ ცვლადში შევინახოთ 
რამდენიმე ერთმანეთთან დაკავშირებული ინფორმაცია.




ობიექტის თვისებებთან (Properties) მისაწვდომად JavaScript-ში გვაქვს ორი გზა:
1. Dot Notation (წერტილის გამოყენებით)
ობიექტის სახელს ვუწერთ წერტილს და შემდეგ იმ თვისების სახელს, რომლის მიღებაც გვინდა.

2. Bracket Notation (კვადრატული ფრჩხილებით)
ობიექტის სახელს ვუწერთ კვადრატულ ფრჩხილებს და შიგნით ვუთითებთ თვისების სახელს ბრჭყალებში.


თუ ობიექტში უკვე გვაქვს რაიმე ინფორმაცია და გვინდა მისი შეცვლა, მივუთითებთ ობიექტის სახელს, თვისებას და ახალ მნიშვნელობას.

*/



/* 
1.

შექმენი student ობიექტი, რომელსაც ექნება:
- name
- surname
- age
- grade
მიანიჭე თითოეულს შესაბამისი მნიშვნელობა.

2.

შექმენი animal ობიექტი შემდეგი თვისებებით:
- name
- type
- color
- age 

3.

მოცემულია:
let book = {
    title: "Harry Potter",
    author: "J.K. Rowling",
    year: 1997
};


- გამოიტანე წიგნის სათაური.
- გამოიტანე ავტორი.
- გამოიტანე გამოცემის წელი.
გამოიყენე ორივე მეთოდი: Dot Notation და Bracket Notation.
*/


// let names = {
//     name1 : 'ana',
//     name2 : 'mari',
//     name3 : 'liza'
// };

// console.log(names.name3) // Dot Notation

// console.log(names['name1']) //Bracket Notation

// names.name1 = 'anamaria';
// names['name2'] = 'ana';

// console.log(names.name1);
// console.log(names.name2);



/*
4.

შცვალე ინფორმაცია 

მოც.
let phone = {
    brand : 'Samsung',
    model : 'S24',
    price : 2000
} 

შეცვალე ბრენდი Apple - ით
და ფასი 3000ით

5.

შექმენი student2 ობიექტი, რომელსაც ექნება:
- name
- surname
- age
- grade - როგორც სია
- city
 1) გამოიყანე სახელი და გვარი 
 2)შეცვალე ასაკი 
3) დაამატე is active ვალიუ იყოს true
*/



let person = {
    name : 'MAri',
    lname : 'Golo',
    age : 15,
    sayHello : function() {
        console.log('Hello')
    }
}

let ress = ('first' in person)
console.log(ress)

// person.sayHello();

// let n1 = 'name'
// let n2 = 'lname' 
// let names = person[n1] + ' hhh ' + person[n2]
// console.log(names)