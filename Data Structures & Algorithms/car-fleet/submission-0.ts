class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const cars: [number, number][] = position.map((pos, i) => [pos, speed[i]]);
        cars.sort((a, b) => b[0] - a[0]);

        const stack: number[] = [];

        for (const [pos, spd] of cars) {
            const time = (target - pos) / spd;
            stack.push(time);

            if (stack.length >= 2 && stack.at(-1)! <= stack.at(-2)!) {
                stack.pop();
            }
        }
        return stack.length;
    }
}
