let message = `Hello, my name is Mika.
I am learning JavaScript.
I am studying Front-End Web Development.`;

console.log(message);


function createHTML(name, course) {
    return `<h1>${name}</h1>
<p>${course}</p>`;
}

let html = createHTML("Mika", "Web Development");

console.log(html);

let add = (num1, num2) => {
    return num1 + num2;
};

let greet = (name) => {
    return `Hello, ${name}!`;
};

console.log(add(10, 5));
console.log(greet("Mika"));


let numbers = [1, 2, 3, 4, 5];

let doubledNumbers = numbers.map((number) => {
    return number * 2;
});

let evenNumbers = numbers.filter((number) => {
    return number % 2 === 0;
});

let total = numbers.reduce((sum, number) => {
    return sum + number;
}, 0);

console.log(doubledNumbers);
console.log(evenNumbers);
console.log(total);
