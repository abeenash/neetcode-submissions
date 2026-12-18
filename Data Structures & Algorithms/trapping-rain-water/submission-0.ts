class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        if(!height || height.length < 3) return 0
        let l = 0, r = height.length - 1
        let maxLeft = height[l], maxRight = height[r], res = 0
        while(l<r){
            if(maxLeft<maxRight){
                l++
                maxLeft = Math.max(maxLeft, height[l])
                res += maxLeft - height[l]
            }else{
                r--
                maxRight = Math.max(maxRight, height[r])
                res += maxRight - height[r]
            }
        }
        return res
    }
}
