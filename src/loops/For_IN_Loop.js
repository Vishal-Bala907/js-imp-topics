const object = { a: 1, b: 2, c: 3 };

for (const property in object) {
  console.log(`${property}`);
}

console.log(Object.keys(object));
console.log(Object.values(object));
console.log(Object.entries(object));

//
