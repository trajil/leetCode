export class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}

// Example 1:
// Input: l1 = [2,4,3], l2 = [5,6,4]
// Output: [7,0,8]
// Explanation: 342 + 465 = 807.

// Example 2:
// Input: l1 = [0], l2 = [0]
// Output: [0]

// Example 3:
// Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
// Output: [8,9,9,9,0,0,0,1]

export function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {

    var number1 = transformLinkedListToNumber(l1!);
    var number2 = transformLinkedListToNumber(l2!);

    var result = number1 + number2;
    
    var linkedList = transformNumberToLinkedList(result)
    result = transformLinkedListToNumber(linkedList)


    return linkedList;
};

function transformLinkedListToNumber(linkedList: ListNode): number {
    if (linkedList.next == null) {
        console.log("OUTPUT OF TRANSFORM: ", linkedList.val)

        return linkedList.val;
    }

    var digitPosition = 0
    var num = 0;

    while (linkedList.next != null) {

        num += linkedList.val * Math.pow(10, digitPosition);
        linkedList = linkedList.next;
        digitPosition++;
    }

    num += linkedList.val * Math.pow(10, digitPosition);
    digitPosition++;

    console.log("OUTPUT OF TRANSFORM: ", num)
    return num;
}

function transformNumberToLinkedList(num: number): ListNode {
    var linkedList = new ListNode();
    var currentNode = new ListNode();
    var nextNode = new ListNode();

    let numToString = num.toString();

    for (let index = numToString.length -1 ; index >= 0; index--) {

        if (index == numToString.length - 1) {
            console.log("position FIRST");

            nextNode = new ListNode();
            currentNode.val = parseInt(numToString[index]);
            currentNode.next = nextNode;

            linkedList.val = currentNode.val;
            linkedList.next = currentNode.next;
            console.log("value: ", linkedList.val);

        }

        if (index > 0 && index <= numToString.length - 1) {
            console.log("position MIDDLE")


            nextNode = new ListNode();
            currentNode.val = parseInt(numToString[index]);
            currentNode.next = nextNode;
            // console.log("value: ", currentNode.val);
        }

        if (index == 0) {
            console.log("position LAST")


            currentNode.val = parseInt(numToString[index]);
            currentNode.next = null;
            // console.log("value: ", currentNode.val);
        }
    }

    console.log(linkedList)
    return linkedList;
}