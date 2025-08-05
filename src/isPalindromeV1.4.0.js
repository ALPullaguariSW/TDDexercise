function isPalindrome(str) {
  if (str.length <= 1) {
    return true;
  }
  
  const normalized = str.toLowerCase().replace(/\s/g, '');
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
}

module.exports = { isPalindrome }; 