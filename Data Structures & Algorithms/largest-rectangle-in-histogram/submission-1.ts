class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        const stack: [number, number][] = [];
        let maxArea: number = 0;

        for (let i = 0; i < heights.length; i++) {
            const currHeight = heights[i];
            let start = i;
            while (stack.length > 0 && stack.at(-1)?.[1] > currHeight) {
                const [index, height] = stack.pop()!;
                maxArea = Math.max(maxArea, height * (i - index)); //height * width
                start = index;
            }
            stack.push([start, currHeight]);
        }

        while (stack.length > 0) {
            const [index, height] = stack.pop()!;
            maxArea = Math.max(maxArea, height * (heights.length - index));
        }

        return maxArea;
    }
}
