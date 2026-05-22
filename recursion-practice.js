/*
1. Write a function named reverseString that takes a string as input.
2. The function should:
○ Return the string itself if it contains only one character (base case).
○ Use recursion to reverse the string by concatenating the last character
of the string with the result of the recursive call on the remaining part
of the string (recursive case).
3. Test the function with various string inputs to verify its correctness.

Example Inputs and Outputs:
reverseString("hello"); // Outputs: "olleh"
reverseString("recursion"); // Outputs: "noisrucer"
reverseString("a"); // Outputs: "a"
reverseString(""); // Outputs: ""

*/

function reverseString(text) {
  if (typeof text !== "string") return "Not a string";
  if (text.length <= 1) return text;
  return text[text.length - 1] + reverseString(text.slice(0, text.length - 1));
}
console.log(reverseString("abi"));
console.log(reverseString("palindrome"));
console.log(reverseString("bob"));
console.log(reverseString("h"));
console.log(reverseString(""));
console.log(reverseString(123));
