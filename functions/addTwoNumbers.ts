class ListNode {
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

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {


    var number1 = transformLinkedListToNumber(l1!);
    var number2 = transformLinkedListToNumber(l2!);

    var result = number1 + number2;


    return transformNumberToLinkedList(result);
};

function transformLinkedListToNumber(linkedList: ListNode): number {
    if (linkedList.next == null) {
        return linkedList.val;
    }

    var digitPosition = 0
    var num = 0;
    while (linkedList.next != null) {

        num += linkedList.val * Math.pow(10, digitPosition);
        linkedList = linkedList.next;
        digitPosition++;
    }

    return num;
}

function transformNumberToLinkedList(num: number): ListNode {
    var linkedList = new ListNode();

    // lets assume 807
    var stringNum = num.toString();


    for (let index = stringNum.length; index > 0; index--) {
        let tempNum = parseInt(stringNum[index]);

        if (index == stringNum.length) {
            linkedList.val = tempNum;
        }
        else{
            
        }

    }


    // identify each digit



    // create Nodes


    return linkedList;
}