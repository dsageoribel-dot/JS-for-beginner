/*C8 ★★ break and continue. Loop from 1 to 20. Skip multiples of 3 with continue ; stop
the loop when you reach 17 with break . Write the expected output before you run it.*/
const out = [];
for (let i = 1; i <= 20; i++) {
  if (i === 17) break;
  if (i % 3 === 0) continue;
  out.push(i);
}
console.log(out.join(" "));