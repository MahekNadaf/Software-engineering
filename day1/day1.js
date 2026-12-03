// Day 1 - Mahek

// Exercise 1: monthly pay
const salary = 700000;
function monthlyPay(s) {
  return s / 12;
}
console.log(monthlyPay(salary));

// Exercise 2: skills array
const skills = ["JavaScript", "HTML", "CSS"];
skills.push("TypeScript");
console.log(skills, skills.length);

// Exercise 3: job object
const job = { title: "Software Engineer", location: "Remote" };
console.log(job.title);

function greet(name) {
  return "Hello," + name;
}
let greeting = greet("Day 1");

function welcome(name = "friend") {
  return "welcome ," + name;
}

welcome();
welcome("Mahek");

function monthlyPay(annual) {
  return annual / 12;
}
function payslip(annual) {
  const m = montlyPay(annual);
  return " monthly pay :" + m;
}
