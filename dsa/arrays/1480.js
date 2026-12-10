/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function (nums) {
  let ans = [];
  let total = 0;
  for (const n of nums) {
    total = total + n;
    ans.push(total);
  }
  return ans;
};
