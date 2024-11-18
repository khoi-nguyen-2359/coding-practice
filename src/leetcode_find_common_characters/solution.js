// https://leetcode.com/problems/find-common-characters/submissions/1455774793/

/**
 * @param {string[]} words
 * @return {string[]}
 */
var commonChars = function (words) {
    var dicts = words.map(w => {
        var d = new Map()
        for (const c of w) {
            d.set(c, (d.get(c) ? d.get(c) : 0) + 1)
        }
        return d
    })
    var result = []
    for (const e of words[0]) {
        var isCommom = true
        for (var i = 1; i < dicts.length; ++i) {
            if (!dicts[i].get(e)) {
                isCommom = false
                break;
            }
            dicts[i].set(e, dicts[i].get(e) - 1)
        }
        if (isCommom) {
            result.push(e)
        }
    }

    return result
};

require('../TestLoop').testLoop([
    { words: ["bella", "label", "roller"], expect: ["e", "l", "l"] },
    { words: ["cool","lock","cook"], expect: ["c","o"] },
    { words: ["cool"], expect: ["c","o", "o", "l"] },
    { words: ["c"], expect: ["c"] },
    { words: ["c", "ca", "can"], expect: ["c"] },
], commonChars)