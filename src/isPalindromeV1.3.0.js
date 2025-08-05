function isPalindrome(str) {
  if (str.length <= 1) {
    return true;
  }
  
  const normalized = str.toLowerCase();
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
}

module.exports = { isPalindrome }; 