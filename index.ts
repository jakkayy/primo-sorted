import { merge } from "./src/merge";

const collection_1 = [1, 4, 7, 10];
const collection_2 = [2, 5, 8, 12];
const collection_3 = [9, 6, 3, 11];

console.log("collection_1:", collection_1);
console.log("collection_2:", collection_2);
console.log("collection_3:", collection_3);
console.log("result:", merge(collection_1, collection_2, collection_3));
