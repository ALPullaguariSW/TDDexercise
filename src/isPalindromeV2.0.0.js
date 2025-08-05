function isPalindrome(str) {
  // Normalizar la cadena: convertir a minúsculas y eliminar espacios
  const normalized = str.toLowerCase().replace(/\s/g, '');
  
  // Casos base: cadena vacía o un solo carácter
  if (normalized.length <= 1) {
    return true;
  }
  
  // Comparar la cadena normalizada con su reverso
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
}

module.exports = { isPalindrome }; 