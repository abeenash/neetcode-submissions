class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const res: number[][] = [];
        nums.sort((a, b) => a - b);
        for (const [i, a] of nums.entries()) {
            if (i > 0 && a === nums[i - 1]) {
                continue;
            }
            let l: number = i + 1;
            let r: number = nums.length - 1;
            while (l < r) {
                const threeSum: number = a + nums[l] + nums[r];
                if (threeSum > 0) {
                    r--;
                } else if (threeSum < 0) {
                    l++;
                } else {
                    res.push([a, nums[l], nums[r]]);
                    l++;
                    while (nums[l] === nums[l - 1] && l < r) {
                        l++;
                    }
                }
            }
        }
        return res;
    }
}
