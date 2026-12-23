const textElement = document.getElementById('text');
console.log('script.js is working', textElement);

if (textElement) {
    textElement.textContent = "my text";
}

console.log('hello world');
console.warn('warning');
console.error('this is error');



// \\\\\\\\\\\\\\ const///////////// 
//  კონსტ გამოძახება იძლევა უპირატესობას ყველა მის ქვემოთ გაშვებულ ბრძანებაზე აქედან გამომდინარე თვდაპირველი ""const"" ტექსტი ან რიცხვი დარჩება უცვლელი და თუ მოგვინდება მისი შესწორება უნდა დავუბრუნდეთ პირვანდელ ""const"" და ხელით შევცვალოთ 


// \\\\\\\\\\\\\let///////////
// ლეთს ეს უპირატესობა არ აქვს და ყოველ გაშვებაზე შეგვიძლია სსურველი გრძანება ცავუწეროთ და გადაეწერება მის წინა ბრძანებას რის შემგომაც იგი იქნება მთავარი


const myNumber = 100;
console.log(myNumber);

let myText = 'hello my friend';
console.log(myText);

myText = 'This world shall know pain';
console.log(myText);

let text = 'this is text';
console.log(text, typeof(text));

let num1 = 200;
console.log(num1, typeof(num1));

let bool = true // false ;
console.log(bool, typeof(bool));

const title = "Menu";
let count = 4;
console.log('${title}: ${count}');
console.log(title.length, title.toUpperCase());
console.log(count > 3, typeof count);

const header = document.getElementById("header");
const firstCard = document.querySelector(".card");
const cards = document.querySelectorAll(".card");
console.log(firstCard, cards.length);

// ბარეთების რაოდენობა სწორია .. ქუარსელექტორალლ = 3 

const missing = document.querySelector(".nothing");
if (missing) {
    missing.textContent = "ok";
}

const heading = document.querySelector("h1");
heading.textContent = "<b>Script</b> Page";

const dodge= document.querySelector(".dodge");
dodge.innerHTML = "<b>New One</b> dishes";

// \\\\textContent თეგებს ტექსტად აჩვენებს \\\\ innerHTML თეგებს უშვებს ჩვეულებრივ კოდად//////

// ტექსტ კონტენტში ჩაწერილი ნებისმიერი სიმბოლო თეგი და ციფრები აისახება ჩვეულებრივად მთავარ ფეიჯზე ტექსტურად .. ფუქციას კარგაგვს ყველა თეგი სადაც ხედავს მომხმარებელი ხოლო ინერჰტმლ განსხვავდება იმით რომ მასში შეგვიძლია გამოვიყენოთ თეგი და ეს თეგი არ გამოჩნდება ტექსუტად და თავის ფუნნქციას შეასრულებს 

const card = document.querySelector(".card");  //1
card.classList.add("active");   //2
card.classList.toggle("featured");  //3
console.log(card.classList.contains("active"));  //4


// 1 ვიპოვეთ ზემოდან ქვემოთ ჩამოშლის პრინციპით პირველი დივ კლასი 

//2 classlist.add("active") დავამატეთ კლასი რაც დაემატა section class="card"  >>> section class="card active" გახდა

// 3 card.classList.toggle("featured") ამ შემთვევაში თუ  გაქვს ("featured") კლასი კოდში toggle ბრძანება მას ამოშლის მაგრამ ვინაიდან ის ჩვენ არ გაომგვიყენებია როგორც ზემოთ დაემატა აქტივე კლასი ისე დაემატება ესეც

// 4 აქ უკვე მოცწმდება კონსოლ ლოგის მეშვეობით ვიძახებთ კარდ კლასლისტს მოქმედებას სადაც ნახულობს არის თუ არა active კლასი მქონე სახელი მინიჭებული ამ ქარდზე .. დადებითი პასუხი თრუ უარყოფითი ფალსე ორივეს ბეჭდავს და გვიჩვენებს კონსოლში არის თუ არა ესა თუ სხვა სახელი მინიჭებული 


const orderBtn = document.querySelector("#order");
orderBtn.setAttribute("disabled", "");
const link = document.querySelector("#github-link");
link.setAttribute("href", "https://github.com");

// მივწვდით  აიდის მეშვეობით ღილაკს რაც გავხადეთ დისაბლედ ანუ უფუნქციო შემდგომ მივწვდით აიდით ლინკს რომელსაც დავუმატეთ ფუნქცია ღილაკზე დაჭერის შემდგომ ლინკზე გვერდზე გადასვლა ჰრეფ შ ჩაჯდა ლინკი "https://github.com" ასე უნდა გამოიყურებოდეს ჩვენი კოდი        
//      (((<button class="btn" id="order" disabled="">button</button>)))
//      (((<a href="https://github.com" id="github-link">GitHub</a>)))


const menuBtn = document.querySelector("#menu-btn");
const menu = document.querySelector(".menu");
const search = document.querySelector("#search");
const output = document.querySelector("#output");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
});

search.addEventListener("input", (event) => {
    output.textContent = event.target.value;
});

cards.forEach((card) => {
    card.addEventListener("click", (event) => {
        card.classList.toggle("selected");
        console.log(event.target);
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "escape") {
        menu.classList.remove("open");
    }
});

// <script src="script.js" defer></script>  დეფერის ჰედში ჩაწერის მინუსი შეფერხებაა როცა ჰტმლ მთელ გვერდს კითხულობს და მერე აკითხავს ჯვს ამან შეყოვნეითი მუშაობა შეიძლება გამოიწვიოს ამიტომაც ვიყენებთ ბოდის დახურვის თეგამდე რომ პარალელურად მოხდეს კოდის კითვა და გაშვება ჯვს 