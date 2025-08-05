# TDD Exercise - isPalindrome Function

## 📋 Descripción

Este proyecto implementa una función `isPalindrome` siguiendo la metodología **Test-Driven Development (TDD)** con JavaScript, Node.js y Jest.

## 🎯 Objetivo

Crear una función que verifique si una cadena es un palíndromo, siguiendo el ciclo TDD:
1. **Red** - Escribir prueba que falle
2. **Green** - Escribir código mínimo para que pase
3. **Refactor** - Mejorar el código manteniendo las pruebas

## 🚀 Características

- ✅ Maneja cadenas vacías
- ✅ Maneja caracteres únicos
- ✅ Detecta palíndromos reales
- ✅ Ignora mayúsculas y minúsculas
- ✅ Ignora espacios en blanco

## 📁 Estructura del Proyecto

```
TDD/
├── src/
│   ├── isPalindrome.js          # Función final
│   ├── isPalindromeV1.0.0.js    # Versión 1: Solo retorna true
│   ├── isPalindromeV1.1.0.js    # Versión 2: Maneja cadenas vacías
│   ├── isPalindromeV1.2.0.js    # Versión 3: Lógica real de palíndromo
│   ├── isPalindromeV1.3.0.js    # Versión 4: Maneja mayúsculas
│   ├── isPalindromeV1.4.0.js    # Versión 5: Maneja espacios
│   └── isPalindromeV2.0.0.js    # Versión final refactorizada
├── tests/
│   └── isPalindrome.test.js     # Todas las pruebas TDD
├── package.json
└── README.md
```

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone https://github.com/ALPullaguariSW/TDDexercise.git
cd TDDexercise

# Instalar dependencias
npm install
```

## 🧪 Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm test -- --watch
```

## 📝 Ejemplos de Uso

```javascript
const { isPalindrome } = require('./src/isPalindrome.js');

console.log(isPalindrome(''));                    // true
console.log(isPalindrome('a'));                   // true
console.log(isPalindrome('ab'));                  // false
console.log(isPalindrome('aa'));                  // true
console.log(isPalindrome('Racecar'));             // true
console.log(isPalindrome('anita lava la tina'));  // true
```

## 🔄 Flujo TDD Implementado

1. **Prueba 1**: Cadena vacía → `true`
2. **Prueba 2**: "a" → `true`
3. **Prueba 3**: "ab" → `false`
4. **Prueba 4**: "aa" → `true`
5. **Prueba 5**: "Racecar" → `true` (ignorar mayúsculas)
6. **Prueba 6**: "anita lava la tina" → `true` (ignorar espacios)

## 🛠️ Tecnologías Utilizadas

- **JavaScript** - Lenguaje de programación
- **Node.js** - Entorno de ejecución
- **Jest** - Framework de testing
- **Git** - Control de versiones

## 👨‍💻 Autor

[ALPullaguariSW](https://github.com/ALPullaguariSW)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
