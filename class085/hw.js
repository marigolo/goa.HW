// 1)

let book = {
    title: 'Good girls guide to murder',
    author: 'Holly Jackson',
    year: 2000
};

console.log(book.author);

// 2)

book.year = 2012;
console.log(book);

// 3) 

let user = {
    name : 'Echo',
    age : 15 
};

user.email = 'Echo6@gmail.com';
console.log(user)

// 4)

let calculator = {
    num1 : 5,
    num2 : 2,
    add() {
        return calculator.num1 + calculator.num2
    }
}

console.log(calculator.add())

// 5)

let person = {
    firstName : 'მარიამ',
    lastName : 'გოლოშვილი',
    sayHello() {
        return `გამარჯობა, მე ვარ ${person.firstName} ${person.lastName}.` 
    }
}

console.log(person.sayHello())


// 6)

let student = {
    fullName : 'Mariam Goloshvili',
    level : 86,
    skills : ['Coding', 'Math'],
    introduce() {
        return 'fullName : ' + this.fullName + ', level : ' +  this.level + ', first skill : ' + this.skills[0]
    }
}

console.log(student.introduce())

// 7)

const techStore = {
    phone: {
        brand: 'Apple',
        price: 1200,
        inStock: true,
        applyDiscount: function(discount) {
            return this.price - (this.price * discount / 100);
        }
    },

    laptop: {
        brand: 'Lenovo',
        price: 2500,
        inStock: true,

        specs: {
            ram: '16GB',
            storage: '512GB SSD',
            cpu: 'Intel Core i5'
        },

        showSpecs: function() {
            console.log('RAM: ' + this.specs.ram);
            console.log('Storage: ' + this.specs.storage);
            console.log('CPU: ' + this.specs.cpu);
        }
    },

    smartwatch: {
        brand: 'Samsung',
        price: 400,
        inStock: false,

        checkBattery: function() {
            return 'Battery: 85%';
        }
    }
};

console.log(techStore.phone);
console.log('Discounted price: ' + techStore.phone.applyDiscount(10));
console.log(techStore.laptop);
techStore.laptop.showSpecs();
console.log(techStore.smartwatch);
console.log(techStore.smartwatch.checkBattery());


// 8)

const tripPlan = {
    transport: {
        train: {
            departure: 'Tbilisi',
            arrival: 'Batumi',
            duration: '5 hours'
        },

        flight: {
            departure: 'Tbilisi',
            arrival: 'Paris',
            duration: '4 hours'
        },

        getRouteInfo: function() {
            console.log('Train: ' + this.train.departure + 
            ' to ' + this.train.arrival + 
            ' - ' + this.train.duration);

            console.log('Flight: ' + this.flight.departure + 
            ' to ' + this.flight.arrival + 
            ' - ' + this.flight.duration);
        }
    },

    accommodation: {
        city: 'Batumi',
        nights: 5,
        pricePerNight: 100,

        totalCost: function() {
            return this.nights * this.pricePerNight;
        }
    }
};

console.log(tripPlan.transport.train);
console.log(tripPlan.transport.flight);
tripPlan.transport.getRouteInfo();
console.log(tripPlan.accommodation);
console.log('Total cost: ' + tripPlan.accommodation.totalCost() + ' GEL');