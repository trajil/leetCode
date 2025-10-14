import { lengthOfLongestSubstring } from "./functions";
import { twoSum } from "./functions";


function testFunction<T extends any[], R>(fn: (...args: T) => R, args: T, description?: string) {
    const result = fn(...args);
    console.log(description ? `${description}: ${result}` : result);
}


// testFunction(twoSum, [[2,7,11,15], 9], "twoSum ([2,7,11,15], 9)");
testFunction(twoSum, [[2,7,11,15], 9], "twoSum ([2,7,11,15], 9)");