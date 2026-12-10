// LeetCode 1929 - Concatenation of Array (Easy, Arrays)
// Given [1,2,1], return [1,2,1,1,2,1]

function getConcatenation(nums) {
  let ans = [];
  for (let n of nums) ans.push(n);
  for (let n of nums) ans.push(n);
  return ans;
}

console.log(getConcatenation([1, 2, 1])); // [1, 2, 1, 1, 2, 1]
