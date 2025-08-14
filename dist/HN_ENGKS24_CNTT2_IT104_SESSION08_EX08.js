"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
function partialUpdate(obj, updates) {
    const result = {};
    for (const key in obj) {
        result[key] = obj[key];
    }
    for (const key in updates) {
        result[key] = updates[key];
    }
    return result;
}
console.log(partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { age: 31 }));
console.log(partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { name: 'Bob', job: 'Designer' }));
