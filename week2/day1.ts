function monthlyPay(yearly: number): number {
  return yearly / 12;
}

function greet(name: string): string {
  return "Hello, " + name;
}

function double(n: number): number {
  return n * 2;
}
function isEven(n: number): boolean {
  return n % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));
console.log(monthlyPay(700000));
console.log(greet("Mahek"));
console.log(double(21));
