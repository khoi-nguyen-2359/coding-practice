/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function (n) {
    var c = n
    var setBits = 0
    while (c != 0) {
        setBits += c & 1
        c = c >> 1
    }
    return setBits
};

require('../TestLoop').testLoop([
    { n: 11, expect: 3 },
    { n: 128, expect: 1 },
    { n: 2147483645, expect: 30 },
    { n: 0, expect: 0 },
    { n: 1, expect: 1 },
], hammingWeight)