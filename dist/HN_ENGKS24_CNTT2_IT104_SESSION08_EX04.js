"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}
const person = { name: "Nam" };
const info = { age: 25 };
const merged = mergeObjects(person, info);
console.log(merged);
