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
    pop(){
        if(this.head === null){
            return undefined;
        }
        if(this.size === 1){
            let current = this.head;
            this.head = null;
            this.tail = null;
            this.size = 0;
            return current.value;
        }
        else {
            let current = this.head;
            this.head = this.head.nextNode;
            this.size--;
            return current.value;
        }
    }
    contains(value){
        if(this.size === 0){
            return false;
        }
        let current = this.head;
        for(let i = 0; i < this.size; i++){
            if(current.value === value){
                return true;
            }
            current = current.nextNode;
        }
        return false;
    }
    findIndex(value){
        if(this.size === 0){
            return -1;
        }
        let current = this.head;
        for(let i = 0; i < this.size; i++){
            if(current.value === value){
                return i;
            }
            current = current.nextNode;
        }
        return -1;        
    }
    toString(){
        if(this.size === 0){
            return "";
        }
        let current = this.head;
        let str = "";
        for(let i = 0; i < this.size; i++){
            str += `( ${current.value} ) -> `;
            current = current.nextNode;
        }
        str += ' null';
        return str;
    }
    insertAt(index, ...values){
        if(index > this.size || index < 0){
            throw new RangeError("out of range");
        }
        if(this.size === 0){
            for(const value of values){
                this.append(value);
            }
        }
        else if(index === 0){
            const oldHead = this.head;
            const newHead = new Node();
            newHead.addValue(values[0]);
            this.head = newHead;
            let current = this.head;
            for(let i = 1; i < values.length; i++){
                const newNode = new Node();
                newNode.addValue(values[i]);
                current.nextNode = newNode;
                current = newNode;
                this.size++;
            }
            current.nextNode = oldHead;
            this.size++;
        }
        else if(index === this.size){
            for(const value of values){
                const newNode = new Node();
                newNode.addValue(value);
                this.tail.nextNode = newNode;
                this.tail = newNode;
                this.size++;
            }
        }
        else {
            let start = this.head;
            for(let i = 0; i < index - 1; i++){
                start = start.nextNode;
            }
            let end = start.nextNode;
            for(const value of values){
                const newNode = new Node();
                newNode.addValue(value);
                start.nextNode = newNode;
                start = newNode;
                this.size++;
            }
            start.nextNode = end;
        }

    }
    removeAt(index){
        if(index < 0 || index >= this.size){
            throw new RangeError("out of range");
        }
        if(this.size === 1){
            this.head = null;
            this.tail = null;
            this.size = 0;
        }
        else if (index === 0){
            this.head = this.head.nextNode;
            this.size--;
        }
        else {
            let target = this.head;
            for(let i = 0; i < index - 1; i++){
                target = target.nextNode;
            }
            target.nextNode = target.nextNode.nextNode;
            this.size--;
        }

    }
}

