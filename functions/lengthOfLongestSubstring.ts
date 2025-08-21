export function lengthOfLongestSubstring(s: string): number {
    if (s.length == 0 || s.length == 1) {
        return s.length;
    }

    var longestSubstringLength = 0;
    var currentSubstringLength = 0;

    let currentSubstring = "";
    let startingIndexOfCurrentSubstring = 0;

    for(let i = 0; i < s.length;)
    {
        if (!currentSubstring.includes(s[i]) ) {
            if (currentSubstringLength == 0) {
                startingIndexOfCurrentSubstring = i;
            }

            currentSubstring += s[i];
            currentSubstringLength++;
            i++;
        }
        else{
            currentSubstring = "";
            if (currentSubstringLength > longestSubstringLength) {
                longestSubstringLength = currentSubstringLength;
            }

            currentSubstringLength = 0;
            i = startingIndexOfCurrentSubstring + 1;
        }

    }
    if (currentSubstringLength > longestSubstringLength) {
                longestSubstringLength = currentSubstringLength;
            }
    

    return longestSubstringLength;
};

// Example 1:

// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3.
// Example 2:

// Input: s = "bbbbb"
// Output: 1
// Explanation: The answer is "b", with the length of 1.
// Example 3:

// Input: s = "pwwkew"
// Output: 3
// Explanation: The answer is "wke", with the length of 3.
// Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.