class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let l: number = 0
        let r: number = s.length - 1
        while(l < r){
            while(l < r && !this.alphaNum(s[l])){
                l++
            }
            while(r > l && !this.alphaNum(s[r])){
                r--
            }
            if(s[l].toLowerCase() !== s[r].toLowerCase()){
                return false
            }
            l++
            r--
        }
        return true
    }

    alphaNum(c:string):boolean{
        const code = c.charCodeAt(0)

        return(
            (code >= 'A'.charCodeAt(0) && code <= 'Z'.charCodeAt(0) ||
             code >= 'a'.charCodeAt(0) && code <= 'z'.charCodeAt(0) ||
             code >= '0'.charCodeAt(0) && code <= '9'.charCodeAt(0)
            )
        )
    }
}
