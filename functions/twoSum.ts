export function twoSum(nums: number[], target: number): number[] {
    var indices = [0, 0]
    var indecesFound = false;

    for (let firstIndex = 0; firstIndex < nums.length && !indecesFound; firstIndex++) {
        
            for (let secondIndex = firstIndex + 1; secondIndex < nums.length && !indecesFound; secondIndex++) {
                if (nums[secondIndex] + nums[firstIndex] == target) {
                    indecesFound = true;
                }
                indices[1] = secondIndex;
            }
        
        indices[0] = firstIndex;
    }

    return indices;
};