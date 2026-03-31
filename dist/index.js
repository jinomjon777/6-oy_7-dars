"use strict";
///////////////homework////////
// 1-masala
// function sumArray(arr: number[]): number {
//       return arr.reduce((a,b)=>a+b)
// }
Object.defineProperty(exports, "__esModule", { value: true });
// 2-masala
// function stringLengths(arr: string[]): number[] {
//       return arr.map(item=>item.length)
// }
// 3-masala
// function tupleToObject(arr: [string, number, string]): {name: string,
// age: number, job: string} {
//       return {name:arr[0], age:arr[1],job:arr[2]}
// }
// 4-masala
// type Car = { make: string; model: string; year: number };
// function getCarModels(cars: Car[]): string[] {
//       return cars.map(Car=>Car.model)
// }
// 5-masala
// type Book = { title: string; author: string; pages: number };
// function addBook(books: Book[], newBook: Book): string[] {
//       books.push(newBook);
//       return books.map(item=>item.title)
// }
// 6-masala
// function checkValue(val: string | number): number {
//        if (typeof val === "string") {
//     return val.length;
//   }
//   if (typeof val === "number") {
//     return val * 2;
//   }
//   return val;
// }
// 7-masala
// function checkId(id: string | number): string {
//       return typeof id
// }
// 8-masala
// function isEven(n: number): boolean {
//       if(n%2===0){
//         return true
//       }
//       return false
// }
// 9-masala
// function safeValue(val: string | null): string {
//       if(val=== null || undefined){
//         return "default"
//       }
//       return val
// }
// 10-masala
// function upperCaseKeys(obj: Record<string, any>): object {
//   const result: Record<string, any> = {};
//   for (const key in obj) {
//     result[key.toUpperCase()] = obj[key];
//   }
//   return result;
// }
// 11-masala
// function fizzBuzz(n: number): string[] {
//   const result: string[] = [];
//   for(let i=1; i<=n; i++){
//     if(i%3===0 && i%5===0){
//       result.push("FizzBuzz")
//     }else if(i%3===0){
//       result.push("Fizz")
//     }else if(i%5===0){
//       result.push("Buzz")
//     }else{
//       result.push(String(i))
//     }
//   }
//   return result
// }
// 12-masala
// function getPermutations(str: string): string[] {
//   const result: string[] = []
//   if (str.length <= 1){
//     return [str]
//   }
//   for (let i = 0; i < str.length; i++) {
//     const current = str[i]
//     const remaining = str.slice(0, i) + str.slice(i + 1)
//     const perms = getPermutations(remaining)
//     for (let perm of perms) {
//       result.push(current + perm)
//     }
//   }
//   return result
// }
// 13-masala
// function jsonDiff(obj1: Record<string, any>, obj2: Record<string, any>): object {
//   const result: Record<string, any> = {};
//   for (const key in obj1) {
//     if(obj1[key]!==obj2[key]){
//       result[key]={
//         old:obj1[key],
//         new:obj2[key]
//       }
//     }
//   }
//   return result
// }
// 14-masala
// function sortIPs(ips: string[]): string[] {
//       return ips.sort((a,b)=>a.length-b.length)
// }
// 15-masala
// function compressString(str: string): string {
//   let result = "";
//   let count = 1;
//   for (let i = 1; i <= str.length; i++) {
//     if (str[i] === str[i - 1]) {
//       count++;
//     } else {
//       result += str[i - 1] + count;
//       count = 1;
//     }
//   }
//   return result;
// }
// 16-masala
// 17-masala
// function groupAnagrams(words: string[]): string[][] {
//    const Arr: Record<string, string[]> = {};
//   for (let str of words) {
//     const key = str.split('').sort().join('')
//     if (!Arr[key]) {
//       Arr[key] = []
//     }
//     Arr[key].push(str)
//   }
//   return Object.values(Arr)
// }
//# sourceMappingURL=index.js.map