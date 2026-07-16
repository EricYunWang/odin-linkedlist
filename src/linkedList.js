import { Node } from "./node.js";

export class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    append(value){
        const newNode = new Node();
        newNode.addValue(value);
        if(this.head === null){
            this.head = newNode;
            this.tail = newNode;
            this.size = 1;
        }
        else {
            this.tail.nextNode = newNode;
            this.tail = newNode;
            this.size++;
        }
    }
    prepend(value){
        const newNode = new Node();
        newNode.addValue(value);
        if(this.head === null){
            this.head = newNode;
            this.tail = newNode;
            this.size = 1;
        }
        else {
            newNode.nextNode = this.head;
            this.head = newNode;
            this.size++;
        }
    }
    getSize(){
        return this.size;
    }
    getHead(){
        if (this.head === null){
            return undefined;
        }
        return this.head.value;
    }
    getTail(){
        if (this.tail === null){
            return undefined;
        }
        return this.tail.value;
    }
    at(index){
        if(index >= this.size || index < 0){
            return undefined;
        }
        if(index === 0){
            return this.head.value;
        }
        else if (index === this.size - 1){
            return this.tail.value;
        }
        else {
            let current = this.head;
            for(let i = 0; i < index; i++){
                current = current.nextNode;
            }
            return current.value;
        }
    }
}

