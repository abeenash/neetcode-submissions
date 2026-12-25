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
     * @return {number}
     */
    maxDepth(root: TreeNode | null): number {
        if (root === null) return 0;
        let level = 0;
        let queue: TreeNode[] = [root];
        while (queue.length > 0) {
            const levelSize = queue.length
            for (let i = 0; i < levelSize; i++) {
                let node = queue.shift()!;
                if (node.left !== null) {
                    queue.push(node.left);
                }
                if (node.right !== null) {
                    queue.push(node.right);
                }
            }
            level += 1;
        }
        return level;
    }
}
