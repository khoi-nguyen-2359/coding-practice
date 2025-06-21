const { ListNode, LinkedList } = require("../LcListNode")


/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
var getIntersectionNode = function(headA, headB) {
    var lenA = 0, lenB = 0
    var curr = headA
    while (curr != null) {
        ++lenA
        curr = curr.next
    }
    curr = headB
    while (curr != null) {
        ++lenB
        curr = curr.next
    }
    var skip = Math.abs(lenA - lenB)
    if (lenA > lenB) {
        curr = headA
    } else {
        curr = headB
    }
    while (skip > 0) {
        --skip
        curr = curr.next
    }
    var currA = headA
    var currB = headB
    if (lenA > lenB) {
        currA = curr
    } else {
        currB = curr
    }
    while (currA != currB) {
        currA = currA.next
        currB = currB.next
    }
    return currA
}

var testcases = []
var headA = LinkedList(4,1,8,4,5)
var headB = headA.next.next
testcases.push({ headA, headB, expect: headA.next.next })

headA = LinkedList(1,9,1,2,4)
headB = LinkedList(3,headA.next.next.next)
testcases.push({ headA, headB, expect: headA.next.next.next })

require('../TestLoop').testLoop([
    ...testcases,
    { headA: LinkedList(2,6,4), headB: LinkedList(1,5), expect: null }
], getIntersectionNode)
