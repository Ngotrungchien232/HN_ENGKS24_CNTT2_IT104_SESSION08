function reverseArry<T>(arr: T[]): T[] {
    return arr.slice().reverse();
}

// goi ham va truyen vao tham so bat ki 
reverseArry([1,2,3]);
reverseArry(['a', 'b', 'c']);