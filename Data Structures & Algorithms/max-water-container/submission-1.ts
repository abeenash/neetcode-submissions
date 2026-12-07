class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let res: number = 0;
        let l: number = 0;
        let r: number = heights.length - 1;
        while (l < r) {
            const area: number = (r - l) * Math.min(heights[l], heights[r]);
            res = Math.max(res, area);
            if (heights[l] < heights[r]) {
                l++;
            } else {
                r--;
            }
        }
        return res;
    }
}
