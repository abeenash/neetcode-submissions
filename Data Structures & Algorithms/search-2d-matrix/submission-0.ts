class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const ROWS: number = matrix.length;
        const COLS: number = matrix[0].length;
        let top = 0,
            bottom = ROWS - 1;
        while (top <= bottom) {
            const row = Math.floor((top + bottom) / 2);
            if (target > matrix[row][COLS - 1]) {
                top = row + 1;
            } else if (target < matrix[row][0]) {
                bottom = row - 1;
            } else {
                break;
            }
        }
        if (top > bottom) {
            return false;
        }
        const row = Math.floor((top + bottom) / 2);
        let l = 0,
            r = COLS - 1;
        while (l <= r) {
            const mid = Math.floor((l + r) / 2);
            if (target > matrix[row][mid]) {
                l = mid + 1;
            } else if (target < matrix[row][mid]) {
                r = mid - 1;
            } else {
                return true;
            }
        }
        return false;
    }
}
