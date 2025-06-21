class LcListNode {
    constructor(val, next) {
        this.val = val
        this.next = next || null
    }

    logList() {
        console.log(this.toArray().join('->'))
    }

    toArray() {
        var curr = this
        var arr = []
        while (curr) {
            arr.push(curr.val)
            curr = curr.next
        }
        return arr
    }

    static ListNode(val, next) {
        if (typeof val == "number") {
            return new LcListNode(val, next)
        }
        if (val instanceof LcListNode) {
            val.next = next
            return val
        }
        return null
    }

    static fromArray(...nodes) {
        var prev
        prev = LcListNode.ListNode(nodes[0])
        var root = prev
        for (var i = 1; i < nodes.length; ++i) {
            var curr = LcListNode.ListNode(nodes[i])
            prev.next = curr
            prev = curr
        }
        return root
    }
}

exports.ListNode = LcListNode.ListNode
exports.LinkedList = LcListNode.fromArray