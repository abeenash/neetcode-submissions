class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const result: number[] = new Array(temperatures.length).fill(0);
        const stack: [number, number][] = [];
        for (let i = 0; i < temperatures.length; i++) {
            const t = temperatures[i];
            while (stack.length > 0 && t > stack.at(-1)![0]) {
                const [stackT, stackIdx] = stack.pop()!;
                result[stackIdx] = i - stackIdx;
            }
            stack.push([t, i]);
        }
        return result;
    }
}
