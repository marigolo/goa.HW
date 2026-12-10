// 3)

let userProfile = {
    username : 'Echo_123',
    email : 'Echo6@gmail.com',
    isVerified : true,
    hobbies : ['Coding', 'Reading','watching movies']
}

console.log(userProfile.username)
console.log(userProfile.email)
console.log(userProfile.isVerified)
console.log(userProfile.hobbies)

userProfile.hobbies.push('listening to music')
console.log(userProfile.hobbies)

// 4)

let book = {
    title: 'Good girls guide to murder',
    author: 'Holly Jackson',
    pages: 400
};

book.isRead = false;
book.isRead = true;
delete book.pages;

console.log(book);

// 5)

let phone = {
    brand : 'Samsung',
    model : 'Samsung Galaxy S26 Ultra',
    storageGB : 256
}

delete phone.brand
phone.color = 'Black'
phone.model = ' iPhone 18 Pro'
phone.storageGB = 256 

console.log(phone)

// 6)

let movie = {
    name: 'X-Men',
    releaseYear: 2000,
    rating: 7.3,
    genres: ['Action', 'Adventure', 'Sci-Fi']
};

console.log(movie.name);
console.log(movie.rating);

movie.director = 'Bryan Singer';
movie.rating = 8.5;
delete movie.releaseYear;

console.log(movie);

// 7)

let bankAccount = {
    owner: 'Alica',
    balance: 1000,
    currency: 'GEL'
};

console.log(bankAccount.owner);
console.log(bankAccount.balance);
console.log(bankAccount.currency);

bankAccount.balance += 500;
bankAccount.isActive = true;
delete bankAccount.currency;

console.log(bankAccount);