/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number[][]}
 */
var findMissingRanges = function(nums, lower, upper) {
    var nums_ext = [lower, ...nums, upper + 1]
    var left = nums_ext[0], right
    var results = []
    for (var i = 1; i < nums_ext.length; ++i) {
        right = nums_ext[i] - 1
        if (left <= right
            //  ||  ((left == right) && ((left != lower && right != upper) || nums.length == 0))
            ) {
            results.push([left, right])
        }
        left = nums_ext[i] + 1
    }
    return results
};

require('../TestLoop').testLoop(
    [
        { nums: [0,1,3,50,75], lower: 0, upper: 99, expect: [[2,2],[4,49],[51,74],[76,99]] },
        { nums: [-1], lower: -1, upper: -1, expect: [] },
    ],
    findMissingRanges
)