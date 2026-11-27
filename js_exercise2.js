/*A5 ★★ Searching in a string. For const email = "keza.divine@sos.rw" , print the result
of: includes("@") , indexOf("@") , startsWith("keza") , endsWith(".rw") . Then use
slice() and indexOf() to print the part before @ (the username).*/
const email = "keza.divine@sos.rw";

console.log(`includes("@")      → ${email.includes("@")}`);
console.log(`indexOf("@")       → ${email.indexOf("@")}`);
console.log(`startsWith("keza") → ${email.startsWith("keza")}`);
console.log(`endsWith(".rw")    → ${email.endsWith(".rw")}`);

// Username = everything before the @
const atIndex = email.indexOf("@");
const username = email.slice(0, atIndex);
console.log(`username           → ${username}`);