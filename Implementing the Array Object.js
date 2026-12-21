/*
Your task will be to implement an object (class) that mimics the array object, but should not actually be an Array. You are otherwise free to choose your own implementation.

The object shall be named List and shall have the methods push, pop, shift, unshift and filter defined on its prototype. Each of these methods should behave exactly as their Array counterpart does. (It is acceptable for filter to return a List or an Array.)
The List constructor must take an arbitrary number of arguments as initial values for your list.
Furthermore, your list should have a length property that dynamically changes as your list changes.

Here are some helpful resources: push, pop, shift, unshift, filter.
*/

class List {
  constructor(...items) {
    items.forEach((item, i) => {
      this[i] = item;
    });
  }

  get length() {
    return Object.keys(this).length;
  }

  push(...values) {
    let len = this.length;
    for (const v of values) {
      this[len++] = v;
    }
    return this.length;
  }

  pop() {
    const len = this.length;
    if (len === 0) return undefined;
    const last = this[len - 1];
    delete this[len - 1];
    return last;
  }

  shift() {
    const len = this.length;
    if (len === 0) return undefined;
    const first = this[0];
    for (let i = 1; i < len; i++) {
      this[i - 1] = this[i];
    }
    delete this[len - 1];
    return first;
  }

  unshift(...values) {
    const len = this.length;
    for (let i = len - 1; i >= 0; i--) {
      this[i + values.length] = this[i];
    }
    values.forEach((v, i) => {
      this[i] = v;
    });
    return this.length;
  }

  filter(callback, thisArg) {
    const result = new List();
    for (let i = 0; i < this.length; i++) {
      if (callback.call(thisArg, this[i], i, this)) {
        result.push(this[i]);
      }
    }
    return result;
  }
}

const list = new List(1, 2, 3, 4);

console.log(list[0]);      // 1
console.log(list[1]);      // 2
console.log(list[2]);      // 3
console.log(list[3]);      // 4
console.log(list.length);  // 4
console.log(list.push(5, 6)); // 6
console.log(list[4]);         // 5
console.log(list[5]);         // 6
console.log(list.pop());   // 6
console.log(list.length);  // 5
console.log(list.shift()); // 1
console.log(list[0]);      // 2
console.log(list.unshift(0)); // 5
console.log(list[0]);         // 0
