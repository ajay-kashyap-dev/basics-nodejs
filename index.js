// console.log("Hello Ajay");
// console.log(global);

// const {genrateRandomNum, celciusToFahrenheit} = require("./utils");

// console.log(`Random Number:  ${genrateRandomNum()}`);

// console.log(`Fahrenheit value: ${celciusToFahrenheit(36)}`);

import getPosts, { getPostsLength } from "./postController.js";

console.log(getPosts());

console.log(`Total number of posts is: ${getPostsLength()}`)