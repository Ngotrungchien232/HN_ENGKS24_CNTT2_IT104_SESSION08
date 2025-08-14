function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return Object.assign({}, obj1, obj2);
}


const person = { name: "Nam" };
const info = { age: 25 };
const merged = mergeObjects(person, info);

console.log(merged);
