//The heart of a salary calculator is one function: monthlyPay(annual) returns the annual salary divided by 12. Your Day 1 number: ₹7,00,000 a year → about ₹58,333 a month. Write the function here, then build the full calculator in VS Code (steps below the checker).
function monthlyPay(annual) {
  return annual / 12;
}

console.log(monthlyPay(700000));
console.log(monthlyPay(900000));
console.log(monthlyPay(1200000));

//Every tip calculator is this function: tipAmount(bill, percent) returns just the tip — bill × percent ÷ 100. ₹1,000 bill at 10% → ₹100 tip. Write it here, then extend it in VS Code.
// In day2/day2.js add a second function totalWithTip(bill, percent) that CALLS tipAmount and returns bill + tip. That's functions calling functions — today's Note 5 in real code.
function tipAmount(bill, percent) {
  return (bill * percent) / 100;
}

function totalWithTip(bill, percent) {
  const tip = tipAmount(bill, percent);
  return bill + tip;
}

console.log(tipAmount(1000, 10)); // 100
console.log(totalWithTip(1000, 10)); // 1100

//gradeOf(marks) turns a number into a grade: 90 or more → "A", 75 or more → "B", 50 or more → "C", anything below → "Keep going". A chain of ifs, highest first — same pattern as fizz.

function gradeOf(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Keep going";
  }
}

console.log(gradeOf(90)); // "A"
console.log(gradeOf(80)); // "B"
console.log(gradeOf(60)); // "C"
console.log(gradeOf(25)); // "Keep going"
