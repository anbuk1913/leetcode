/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function(s) {
    let ans = 0
    for(let i=0;i<s.length;i++){
        ans+=(123-s[i].charCodeAt(0))*(i+1)
        console.log(ans)
    }
    return ans
};