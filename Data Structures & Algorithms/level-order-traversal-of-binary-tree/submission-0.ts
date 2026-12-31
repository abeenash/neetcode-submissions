/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        let res: number[][] = [];
        let queue: TreeNode[] = [root];
        while (queue.length > 0) {
            const levelSize: number = queue.length;
            const level: number[] = [];
            for (let i = 0; i < levelSize; i++) {
                const node = queue.shift();
                if (node) {
                    level.push(node.val);
                    queue.push(node.left);
                    queue.push(node.right);
                }
            }
            if (level.length > 0) res.push(level);
        }
        return res;
    }
}
