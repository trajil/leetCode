import { lengthOfLongestSubstring } from "./functions";
import { twoSum } from "./functions";
import { addTwoNumbers, ListNode } from "./functions/addTwoNumbers";



function testFunction<T extends any[], R>(fn: (...args: T) => R, args: T, description?: string) {
    const result = fn(...args);
    console.log(description ? `${description}: ${result}` : result);
}
// Example 1:
// Input: l1 = [2,4,3], l2 = [5,6,4]
// Output: [7,0,8]
// Explanation: 342 + 465 = 807.
let myNode13 = new ListNode(3);
let myNode12 = new ListNode(4,myNode13);
let myNode1 = new ListNode(2,myNode12);

let myNode23 = new ListNode(4);
let myNode22 = new ListNode(6,myNode23);
let myNode2 = new ListNode(5,myNode22);

// testFunction(twoSum, [[2,7,11,15], 9], "twoSum ([2,7,11,15], 9)");
testFunction(addTwoNumbers, [myNode1, myNode2], "addTwoNumbers, [myNode1, myNode2]");