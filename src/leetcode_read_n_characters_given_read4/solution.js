/**
 * Definition for read4()
 * 
 * @param {character[]} buf4 Destination buffer
 * @return {number} The number of actual characters read
 * read4 = function(buf4) {
 *     ...
 * };
 */

/**
 * @param {function} read4()
 * @return {function}
 */
var solution = function (read4) {
    /**
     * @param {character[]} buf Destination buffer
     * @param {number} n Number of characters to read
     * @return {number} The number of actual characters read
     */
    return function (buf, n) {
        var total = 0
        var buf4 = [null, null, null, null]
        do {
            var actual = read4(buf4)
            if (total + actual > n) {
                actual = n - total
                total = n
            } else {
                total += actual
            }
            for (var i = 0; i < actual; ++i) {
                buf[total - i] = buf4[actual - i - 1]
            }
            if (total == n) {
                return total
            }
        } while (true)
    };
};