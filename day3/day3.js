//Build 1 · Student Marks Tracker — find the topper.
//Every marks tracker needs this: topperName(students) takes [{ name, marks }, …] and returns the NAME of the student with the highest marks. Use the best-so-far pattern from Exercise 8 — but now the 'best' is a whole student object, and you compare .marks
// In VS Code: make a day3 folder next to day2, put this in day3/day3.js with a class list of 5 students (invent your own names and marks), and also print the topper's marks. Run it with: node day3/day3.js

function topperName(students) {
  let topper = students[0];
  for (const s of students) {
    if (s.marks > topper.marks) {
      topper = s;
    }
  }
  return topper.name;
}

console.log(
  topperName([
    { name: "Asha", marks: 88 },
    { name: "Ravi", marks: 95 },
    { name: "Mahek", marks: 99 },
    { name: "saniya", marks: 60 },
    { name: "Kavita", marks: 50 },
  ]),
);

//Build 2 · Shopping Cart Total
//Every shop app does this maths: cartTotal(items) takes [{ name, price, qty }, …] and returns the total bill — each item costs price × qty, and the total is the sum over the whole cart.
//In day3/day3.js, build a cart of 4 things you'd actually buy, print each line (name × qty) with a loop, then print the total from cartTotal. That's a real shop bill.

// Build 2 · Shopping Cart Total
function cartTotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  return total;
}

const cart = [
  { name: "Notebook", price: 120, qty: 2 },
  { name: "Pen", price: 50, qty: 4 },
  { name: "Water Bottle", price: 299, qty: 1 },
  { name: "Backpack", price: 899, qty: 1 },
];

// Print each line of the bill
for (const item of cart) {
  console.log(item.name + " x " + item.qty + " = Rs." + item.price * item.qty);
}

// Print the total from cartTotal
console.log("Total bill: Rs." + cartTotal(cart));

//A contacts app is a search: findPhone(contacts, name) takes [{ name, phone }, …] and a name, and returns that person's phone number — or the string "Not found" if the name isn't in the list. find is built for exactly this, but a loop with an early return works too.
//In day3/day3.js, make a contacts list of 5 people, print all names with a loop, then look up two names — one that's in the list and one that isn't — and print both results.

function findPhone(contacts, name) {
  for (const c of contacts) {
    if (c.name === name) {
      return c.phone;
    }
  }
  return "Not found";
}

console.log(findPhone([{ name: "Asha", phone: "98200 11111" }], "Asha"));
console.log(findPhone([{ name: "noor", phone: "98222 22222" }], "mehtab"));
console.log(findPhone([{ name: "bebo", phone: "98200 33333" }], "bebo"));
console.log(findPhone([{ name: "saniya", phone: "98200 44444" }], "saniya"));
console.log(findPhone([{ name: "Mahek", phone: "98200 55555" }], "Mahek"));

function findPhone(contacts, name) {
  for (const c of contacts) {
    if (c.name === name) {
      return c.phone;
    }
  }
  return "Not Found";
}
