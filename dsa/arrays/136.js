/**  Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

You must implement a solution with a linear runtime complexity and use only constant extra space.
Input:
const nums = [2, 2, 1];


Output: 1 */
/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  let count = {};
  for (let n of nums) {
    count[n] = (count[n] || 0) + 1;
  }
  for (let n of nums) {
    if (count[n] === 1) return n;
  }
};
