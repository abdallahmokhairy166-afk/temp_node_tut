const _= require('lodash')
console.log(_.isString(90)); 
 // true
 const text = "hello world";

// Capitalize first letter
console.log(_.capitalize(text)); // "Hello world"

// Convert to kebab-case
console.log(_.kebabCase(text));  // "hello-world"
