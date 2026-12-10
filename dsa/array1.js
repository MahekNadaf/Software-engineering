// Day 7 Boss Fight - first 5 DSA problems (arrays)

function biggest(nums) {
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > best) best = nums[i];
  }
  return best;
}

function countPasses(marks) {
  let count = 0;
  for (let m of marks) {
    if (m >= 40) count++;
  }
  return count;
}

function classAverage(marks) {
  let total = 0;
  for (let m of marks) total += m;
  return total / marks.length;
}

function findPhone(contacts, name) {
  for (let c of contacts) {
    if (c.name === name) return c.phone;
  }
  return "Not Found";
}

function sumEven(nums) {
  let total = 0;
  for (let n of nums) {
    if (n % 2 === 0) total += n;
  }
  return total;
}

console.log(biggest([3, 9, 4])); // 9
console.log(countPasses([35, 80, 92, 47])); // 2
console.log(classAverage([92, 78, 85])); // 85
console.log(sumEven([1, 2, 3, 4])); // 6
