/**
 * @param {string} word
 * @param {string} abbr
 * @return {boolean}
 */
var validWordAbbreviation = function (word, abbr) {
    var i = 0, j = 0
    while (true) {
        if (isNaN(abbr[j])) {
            if (abbr[j] != word[i]) {
                return false
            }
            ++i
            ++j
        } else {
            // extract the digit string
            var digits = ''
            do {
                digits += abbr[j++]
            } while (!isNaN(abbr[j]))

            // process the digit string
            if (digits[0] == '0') {
                return false
            }
            var number = Number.parseInt(digits)
            i += number
        }
        if (i > word.length) {
            return false
        } else if (i == word.length && j == abbr.length) {
            return true
        }
    }
};

require('../TestLoop').testLoop([
    { word: 'internationalization', abbr: 'i12iz4n', expect: true },
    { word: 'apple', abbr: 'a2le', expect: true },
    { word: 'hi', abbr: 'hi1', expect: false },
    { word: 'apple', abbr: 'a2e', expect: false },
    { word: 'apple', abbr: '5', expect: true },
    { word: 'z', abbr: '1', expect: true },
    { word: 'zz', abbr: '02', expect: false },
], validWordAbbreviation)