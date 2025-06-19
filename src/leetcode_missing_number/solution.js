/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    var n = nums.length
    if (n == 1) {
        return 1 - nums[0]
    }
    var bits = Math.floor(Math.log2(n)) + 1
    var max = ~(-1 << bits)
    var mid = ~(-1 << (bits - 1))
    var lowerXors = null, upperXors = null;
    for (var i = 0; i < n; ++i) {
        if (nums[i] <= mid) {
            if (lowerXors == null) {
                lowerXors = nums[i]
            } else {
                lowerXors ^= nums[i]
            }
        } else {
            if (upperXors == null) {
                upperXors = nums[i]
            } else {
                upperXors ^= nums[i]
            }
        }
    }
    for (var i = n + 1; i <= max; ++i) {
        upperXors ^= i;
    }
    // console.log(lowerXors + ' ^ ' + upperXors)
    return lowerXors ^ upperXors
}

// console.log(13/2)

require('../TestLoop').testLoop([
    {nums: [1], expect: 0},
    {nums: [0], expect: 1},
    {nums: [3,0,1], expect: 2},
    {nums: [0,1], expect: 2},
    {nums: [9,6,4,2,3,5,7,0,1], expect: 8},
    {nums: [0,1,2], expect: 3},
    {nums: [0,1,2,4], expect: 3},
    {nums: [0,1,3,4,5,7,6], expect: 2},
    {nums: [0,3,1,6,4,5,9,8,2], expect: 7},
], missingNumber);