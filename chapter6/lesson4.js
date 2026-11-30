// linked list with iterator

class Node {
  #length = 1;

  constructor(value, next) {
    this.value = value; // eg: 1 or "fuck"
    this.next = next; // next node
  }

  get length() {
    // if only 1 node => 1 + 0 = 1
    // if more node, this.next.length() is doing recursion, for each frame returns one more
    return this.#length + (this.next ? this.next.length : 0);
  }
}

class List {
  #length = 0; // size of nodes

  constructor(head = null) {
    this.head = head;
  }

  // length
  get length() {
    return this.#length;
  }

  // get the length form nodes , with recursion
  get size() {
    return this.head.length;
  }

  // array to list
  static fromArray(array) {
    // empty array, empty list
    // this, inside static method, refers to class constructor, List
    if (array.length === 0) return new this();

    // instance of List
    const list = new List();

    //  first node, keep current node, as we loop
    let currentNode = new Node(array[0], null);

    // set the head, to first node
    list.head = currentNode;
    list.#length++;

    // loop over the array
    for (let i = 1; i < array.length; i++) {
      list.#length++; // each element in our array, creates a node
      // current node
      const node = new Node(array[i], null);

      // node[0].next = node[1]
      currentNode.next = node;
      // current = node[1]
      currentNode = node;
    }

    return list;
  }
}
// const l = new List();

// const list = List.fromArray([1]);
// console.log(list.head);
// console.log(list.length);

// an iterator, that helps us with for of loop and so on

class ListIterator {
  constructor(list) {
    this.list = list;
    // init current node, by list.head
    this.current = this.list.head;
  }

  // we call this on iteration, to get the next node
  next() {
    // last node or empty list.head,
    //  list iterator exhausted
    if (this.current === null) return { value: undefined, done: true };

    const value = this.current.value;
    // set the next node
    this.current = this.current.next;

    // return iterator object
    return { value, done: false };
  }
}

// make List iterable
// now, for of , can look for a method called [Symbol.iterator] on our List
// so, for of => gets an iterator, an can call iterator.next()
List.prototype[Symbol.iterator] = function () {
  // ListIterator(List) takes instance of list
  return new ListIterator(this);
};

// lets try looping over our linked-list
const list = List.fromArray([1, 2, 3, 4]);
console.log(list.length, "list size"); // 4
console.log("size with recursion: ", list.size); //4

// for (let el of list) {
//   console.log(el);
// }

// spread also works with iterator
console.log([...list]); // [ 1, 2, 3, 4 ]

/*
1. for...of asks list for an iterator.

2. list[Symbol.iterator]() returns a ListIterator.

3. The loop calls iterator.next().

4. The iterator returns:
   {value: 1, done: false}

5. The loop uses 1.

6. The loop asks again.

7. The iterator returns 2, then 3.

8. Finally it returns:
   {done: true}

9. The loop stops.

*/
