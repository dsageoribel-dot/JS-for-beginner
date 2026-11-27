/*D2 ★★ Palindrome. Write isPalindrome(word) that builds the reversed word with a loop
(no reverse() ), ignoring capital letters. Test: "level", "Kayak", "hello"*/
function isPalindrome(word) {
  const lower = word.toLowerCase();
  let reversed = "";
  for (let i = lower.length - 1; i >= 0; i--) {
    reversed += lower[i];
  }

  return reversed === lower;
}
for (const w of ["level", "Kayak", "hello"]) {
  console.log(`${w} → ${isPalindrome(w)}`);
}