function isPalindrome(str) {
  if (str.length <= 1) {
    return true;
  }
  
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}

module.exports = { isPalindrome }; 