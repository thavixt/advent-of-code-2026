import { sorted } from "../1/code"

const lowest = sorted.slice(0, 3)
console.log(lowest)

const answer = lowest.reduce((prev, cur) => prev * +cur[0], 1);
console.log("Answer:", answer);
