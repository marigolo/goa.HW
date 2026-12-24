// 2)

let triengle = {
    width : 20,
    height: 10,
    getArea(){
        return this.width * this.height
    }
}

console.log(triengle.getArea())

// 3)

const movies = [
  { title: "Inception", rating: 9 },
  { title: "Avatar", rating: 7.5 },
  { title: "Joker", rating: 8.2 },
  { title: "Tenet", rating: 6.9 }
];

let sortedRating = movies.sort((a , b) => b.rating - a.rating)
console.log(sortedRating)

// 4)

const phones = [
  { model: "iPhone 15", price: 1200 },
  { model: "Samsung Galaxy S24", price: 950 },
  { model: "Xiaomi Redmi 13", price: 250 },
  { model: "Pixel 8", price: 800 }
];

let sortedPhones = phones.sort((a, b) => a.price - b.price)
console.log(sortedPhones[0].model)


// 5) 

const books = [
  { title: "Harry Potter", pages: 500 },
  { title: "The Little Prince", pages: 120 },
  { title: "Lord of the Rings", pages: 700 },
  { title: "Animal Farm", pages: 250 },
];

let over300PagesTitles = books
    .filter(book => book.pages > 300)
    .map(book => book.title);

console.log(over300PagesTitles);


// 6)

const Phones = [
  { model: "iPhone 15", price: 1200 },
  { model: "Samsung Galaxy S24", price: 950 },
  { model: "Xiaomi Redmi 13", price: 250 },
  { model: "Pixel 8", price: 800 }
];

let sortPhones = Phones.sort((a, b) => a.price - b.price);
let sumPhonesPrice = Phones.reduce((sum, phone) => sum + phone.price, 0);
console.log(sortPhones);
console.log(sumPhonesPrice);

// 7) 

let Books = [
    { author: 'George Orwell', title: '1984', pages: 328, year: 1948 },
    { author: 'Jane Austen', title: 'Pride and Prejudice', pages: 400, year: 1813 },
    { author: 'Mark Twain', title: 'The Adventures of Tom Sawyer', pages: 272, year: 1876 },
    { author: 'F. Scott Fitzgerald', title: 'The Great Gatsby', pages: 180, year: 1925 },
    { author: 'Ernest Hemingway', title: 'The Old Man and the Sea', pages: 127, year: 1952 }
];

Books.forEach(book => console.log(book.title));
let over200PagesTitles = Books
    .filter(book => book.pages <= 200)
    .map(book => book.title);
let sortedBooks = Books.sort((a, b) => a.year - b.year);
let aBooks = Books.filter(book => book.title.startsWith('A'));

console.log(over200PagesTitles);
console.log(sortedBooks);
console.log(aBooks); 

// 8)

let products = [
  { name: "Mouse", price: 15 },
  { name: "Keyboard", price: 45 },
  { name: "USB Cable", price: 7 },
  { name: "Headphones", price: 29.9 },
  { name: "Webcam", price: 52 }
];

let groupedProducts = products.reduce((acc, product) => {
  if (product.price > 20) {
    acc.expensive.push(product);
  } else {
    acc.cheap.push(product);
  }

  return acc;
}, {
  expensive: [],
  cheap: []
});

console.log(groupedProducts);