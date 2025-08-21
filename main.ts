import { lengthOfLongestSubstring } from "./functions";
import { twoSum } from "./functions";

var nums = [2, 7, 11, 15];
var target = 9; 

var result = twoSum(nums, target);
console.log(`Indices of numbers that add up to ${target}:`, result);