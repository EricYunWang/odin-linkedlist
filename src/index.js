import { LinkedList } from "./linkedList.js";

const ll = new LinkedList();

ll.append("11");
ll.append(1);
ll.append(2);
ll.append(3);
// ll.append(4);
// ll.append(5);
// ll.append(6);

console.log(ll.insertAt(1, 2));
console.log(ll.toString());
console.log(ll.getSize());