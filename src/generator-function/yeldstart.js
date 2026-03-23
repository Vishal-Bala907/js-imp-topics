function* anotherGenerator(i) {
  yield i + 1;
  yield i + 2;
  yield i + 3;
  return i + 4;
}

function* generator(i) {
  yield i;
  const result = yield* anotherGenerator(i);
  console.log(result);

  yield i + 10;
}

const gen = generator(10);

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next());

console.log(gen.next().value);
