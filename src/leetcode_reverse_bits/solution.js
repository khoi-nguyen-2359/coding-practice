/**
 * @param {number} n - a positive integer
 * @return {number} - a positive integer
 */
var reverseBits = function(n) {
    var getBit = function(n,i) {
        return (n >>> i) & 0x1
    }

    var setBit = function(n, i, v) {
        if (v == 0) {
            return ~(1 << i) & n
        }
        return (1 << i) | n
    }

    for (var i = 0; i < 16; ++i) {
        var rb = getBit(n, i)
        var lb = getBit(n, 32-i-1)
        n = setBit(n, i, lb)
        n = setBit(n,32-i-1,rb)
    }

    return n >>> 0 // n is not uInt32 by default
};

function printBits(n) {
    var bits = ''
    for (var i = 31; i >= 0; --i) {
        bits += getBit(n, i)
    }
    return bits
}

require("../TestLoop").testLoop([
    { n: 16842880, expect: 16810112 },
    { n: 16875648, expect: 16875648 },
    { n: 2147483649, expect: 2147483649 },
    { n: 372, expect: 780140544 },
    { n: 12, expect: 805306368 },
    { n: 4294967258, expect: 1543503871 },
    { n: 43261596, expect: 964176192},
    { n: 4294967293, expect: 3221225471},
], reverseBits)