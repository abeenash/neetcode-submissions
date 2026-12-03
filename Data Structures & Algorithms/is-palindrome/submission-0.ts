class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const cleanedString: string = s.toLowerCase().replace(/[^a-z0-9]/g, "");
        const reversedString: string = cleanedString.split("").reverse().join("");
        if (reversedString === cleanedString) {
            return true;
        }
        return false;
    }
}
