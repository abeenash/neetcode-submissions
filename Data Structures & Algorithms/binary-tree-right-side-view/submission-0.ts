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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        const res: number[] = [];
        const queue: (TreeNode | null)[] = [root];

        while (queue.length > 0) {
            let rightSide: TreeNode | null = null;
            const levelSize = queue.length;
            for (let i = 0; i < levelSize; i++) {
                const node = queue.shift();
                if (node) {
                    rightSide = node;
                    queue.push(node.left);
                    queue.push(node.right);
                }
            }
            if (rightSide !== null) {
                res.push(rightSide.val);
            }
        }
        return res;
    }
}
