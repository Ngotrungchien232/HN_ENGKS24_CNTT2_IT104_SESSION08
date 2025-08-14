function partialUpdate<T>(obj: T, updates: Partial<T>): T {
  const result = {} as T;

  for (const key in obj) {
    result[key] = obj[key];
  }

  for (const key in updates) {
    result[key] = updates[key] as T[typeof key];
  }

  return result;
}

console.log(partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { age: 31 }));
console.log(partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { name: 'Bob', job: 'Designer' }));

