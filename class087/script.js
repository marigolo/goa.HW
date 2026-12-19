// // // Looping Through Objects - In JavaScript, you can loop through the properties of an object using a `for...in` loop. Here's an example:
// // // because the `for...in` loop iterates over all enumerable properties of the object, allowing you to access both the property names (keys) and their corresponding values.
// // let user = {
// //     name: 'Echo',
// //     age: 15,
// //     email: 'Echo6@gmail.com'
// // };

// // for (let key in user) {
// //     console.log(key + ': ' + user[key]);
// // }

// // // 2)

// // let spaceship = {
// //     crew: {
// //     captain: { 
// //         name: 'Lily', 
// //         degree: 'Computer Engineering', 
// //         cheerTeam() { console.log('You got this!') } 
// //         },
// //     'chief officer': { 
// //         name: 'Dan', 
// //         degree: 'Aerospace Engineering', 
// //         agree() { console.log('I agree, captain!') } 
// //         },
// //     medic: { 
// //         name: 'Clementine', 
// //         degree: 'Physics', 
// //         announce() { console.log(`Jets on!`) } },
// //     translator: {
// //         name: 'Shauna', 
// //         degree: 'Conservation Science', 
// //         powerFuel() { console.log('The tank is full!') } 
// //         }
// //     }
// // }; 

// // for (let crewMember in spaceship.crew) {
// //     console.log(`${crewMember}: ${spaceship.crew[crewMember].name}`);
// // }

// // // console.log(`${crewMember}: ${spaceship.crew[crewMember].name}`); - ეს არის იმისთვის რომ გამოვიტანოთ crewMember-ის სახელი და spaceship.crew[crewMember].name - ეს არის იმისთვის რომ გამოვიტანოთ spaceship-ის crewMember-ის სახელი.




// // 1) გაქვს ლეპტოპების მასივი, იპოვე ყველაზე ძვირი და გამოიტანე კონსოლში
 
//  const laptops = [
//  { model: "Dell XPS 13", price: 1800 },
//  { model: "MacBook Pro 14", price: 2499 },
//  { model: "Lenovo ThinkPad X1", price: 2100 },
//  { model: "Asus Zephyrus G14", price: 1999 },
// ];

// // let price =  0 
// // let expensiveLaptop;

// // for (let i in laptops) {
// //     if (laptops[i].price > price) {{
// //         price = laptops[i].price;
// //         expensiveLaptop = laptops[i];
// //     }
// // }
// // }
// // console.log(`ყველაზე ძვირი ლეპტოპი არის: ${expensiveLaptop.model} და მისი ფასი არის: ${expensiveLaptop.price}$`);

// const expensiveLaptop = laptops.reduce((max, laptop) => {
//     return laptop.price > max.price ? laptop : max;
// });

// console.log(expensiveLaptop);


// // 2) დაბეჭდე მხოლოდ იმ სტუდენტების სახელები, რომელთაც passed === true.
// const students = [
//   { name: "Giorgi", score: 85, passed: true },
//   { name: "Nika", score: 50, passed: false },
//   { name: "Mariam", score: 92, passed: true },
//   { name: "Luka", score: 60, passed: false }
// ];


// // for(let x in students) {
// //     if(students[x].passed === true) {
// //         console.log(students[x].name);
// //     }
// // }


// const passedStudents = students
//     .filter(student => student.passed === true)

// console.log(passedStudents);

// // 3) გაფილტრე ისეთი პროდუქტები, რომლებიც 10$-ზე იაფია და დააბრუნე მხოლოდ მათი სათაურების მასივი.

// const products = [
//   { title: "Pencil", price: 2 },
//   { title: "Notebook", price: 5 },
//   { title: "Backpack", price: 35 },
//   { title: "Ruler", price: 3 },
//   { title: "Calculator", price: 40 }
// ];


// // let cheapProducts = [];

// // for (let i in products) {
// //     if (products[i].price < 10) {
// //         cheapProducts.push(products[i].title);
// //     }
// // }
// // console.log(cheapProducts);

// // const cheapProducts = products
// //     .filter(product => product.price < 10)
// //     .map(product => product.title);

// // console.log(cheapProducts);

// let cheapProducts = [];

// products.forEach(product => {
//     if (product.price < 10) {
//         cheapProducts.push(product.title);
//     }
// });

// console.log(cheapProducts);




// 4) შექმენით movies მასივი, რომელშიც გაერთიანებული იქნება 5 ობიექტი, თითოეულს უნდა ჰქონდეს title და rating-ი. თქვენი დავალებაა ზრდადობის მიხედვით დაალაგოთ ფილმები მათი რეიტინგების მიხედვით.

// let movies = {
//     first: {
//         title: 'The Shawshank Redemption',
//         rating: 9.3
//     },
//     second: {
//         title: 'The Godfather',
//         rating: 9.2
//     },
//     third: {
//         title: 'The Dark Knight',
//         rating: 9.0
//     },
//     fourth: {
//         title: 'Pulp Fiction',
//         rating: 8.9
//     },
//     fifth: {
//         title: 'Forrest Gump',
//         rating: 8.8
//     }
// };

// function sortMoviesByRating(movies) {
//     let moviesArray = Object.values(movies);
//     moviesArray.sort((a, b) => a.rating - b.rating);
//     return moviesArray;
// }

// const sortedMovies = sortMoviesByRating(movies);
// console.log(sortedMovies);


// 5) შექმენით phones მასივი, რომელშიც იქნება 4 ობიექტი, თითოეულს უნდა ჰქონდეს model და price. იპოვეთ ყველაზე ძვირი ტელეფონი და გამოიტანეთ მისი price*/

// let phones = [
//     { model: 'iPhone 13', price: 999 },
//     { model: 'Samsung Galaxy S21', price: 799 },
//     { model: 'Google Pixel 6', price: 599 },
//     { model: 'OnePlus 9', price: 729 }
// ];

// const mostExpensivePhone = phones.reduce((max, phone) => {
//     return phone.price > max.price ? phone : max;
// });

// console.log(mostExpensivePhone.price);


/* 6) შექმენით books მასივი, რომელშიც 5 ობიექტს ჩასვამთ. მათ ექნებათ author, title, pages და year. 
• კონსოლში გამოიტანეთ თითოეულის title
• სიაში შეინახეთ მხოლოდ ისეთი წიგნების სათაურები, რომელთა გვერდების რაოდენობაც 200-ს არ აღემატება
• დასორტეთ მასივი გამოშვების წლის მიხედვით
• იპოვეთ წიგნები, რომელთა სახელებიც 'A' ზე იწყება */

let books = [
    { author: 'George Orwell', title: '1984', pages: 328, year: 1948 },
    { author: 'Jane Austen', title: 'Pride and Prejudice', pages: 400, year: 1813 },
    { author: 'Mark Twain', title: 'The Adventures of Tom Sawyer', pages: 272, year: 1876 },
    { author: 'F. Scott Fitzgerald', title: 'The Great Gatsby', pages: 180, year: 1925 },
    { author: 'Ernest Hemingway', title: 'The Old Man and the Sea', pages: 127, year: 1952 }
];

// 1)
const bookTitles = books.forEach(book => console.log(book.title));

// 2)
let over200PagesTitles = books
    .filter(book => book.pages <= 200)
    .map(book => book.title);
console.log(over200PagesTitles);

// 3)
let sortedBooks = books.sort((a, b) => a.year - b.year);
console.log(sortedBooks);

// 4)
let aBooks = books.filter(book => book.title.startsWith('A'));
console.log(aBooks);    