/**
 * @param {[object]} testcases 
 * @param {function} func 
 * @param {[integer]} tcSelection 
 */
const testLoop = function (testcases, func, tcSelection) {
    if (tcSelection) {
        testcases = testcases.filter((val, idx, arr) => tcSelection.includes(idx))
    }
    testcases.forEach((tc, idx) => {
        console.log(idx + 1, ". Test Case: ", JSON.stringify(tc))
        if (tc.expect === undefined) {
            console.log("❗️ TestCase.expect field must be defined. Exit.")
            return
        }
        var actual = func(...Object.values(tc))
        var assert = JSON.stringify(tc.expect) == JSON.stringify(actual)
        if (assert) {
            console.log('✅ PASSED')
        } else {
            console.log('❌ FAILED, actual: ', actual)
        }
    });
}

exports.testLoop = testLoop