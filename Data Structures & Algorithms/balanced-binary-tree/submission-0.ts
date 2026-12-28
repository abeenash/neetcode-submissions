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
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {
        if (root === null) return true;
        return (
            Math.abs(this.height(root.left) - this.height(root.right)) <= 1 &&
            this.isBalanced(root.left) &&
            this.isBalanced(root.right)
        );
    }

    height(node: TreeNode | null): number {
        if (node === null) return 0;
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }
    //but this one is slower because height() will go through the whole subtree, then isBalanced(root.left) goes through much of it again. the same nodes are counted repeatedly. TC => O(nlogn) on a balanced tree but can be O(n^2) for a skewed tree  
}
