class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const characterSet = new Set<string>();
        let l = 0,
            res = 0;
        for (let r = 0; r < s.length; r++) {
            while (characterSet.has(s[r])) {
                characterSet.delete(s[l]);
                l++;
            }
            characterSet.add(s[r]);
            res = Math.max(res, r - l + 1);
        }
        return res;
    }
}
