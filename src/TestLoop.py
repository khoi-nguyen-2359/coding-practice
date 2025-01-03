from typing import List, Any

def testLoop(testcases: List[List[Any]], getTestFunc, assertFunc = None):
    for i in range(len(testcases)):
        tc = testcases[i]
        expect = tc[len(tc) - 1]
        args = tc[:-1]
        print(f"{i}. Test case: {args}")
        actual = getTestFunc()(*args)
        passed = False
        if actual == None:
            passed = assertFunc(tc)
        else:
            passed = expect == actual

        if passed:
            print("✅ PASSED")
        else:
            print(f"❌ FAILED, actual: {actual}")