const input = await Bun.file(`${import.meta.dir}/input.txt`).text();
// console.log(input)

const arr = input.split(/\s+/);
// console.log(arr)

const acc = arr.reduce((prev, cur) => {
  const count = !!prev[cur] ? prev[cur] + 1 : 1;
  return {
    ...prev,
    [cur]: count,
  }
}, {} as Record<string, number>);
console.log(acc)

const h = Object.entries(acc);
console.log(h)

export const sorted = h.sort((a, b) => a[1] >= b[1] ? 1 : -1)
console.log(sorted)

const top = sorted.slice(-3);
console.log(top);
const res = top.reduce((prev, cur) => prev * +cur[0], 1);
console.log("Answer:", res);