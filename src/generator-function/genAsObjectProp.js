const someObj = {
  *generator() {
    yield 1;
    yield 2;
    yield 3;
  },
};

const gen = someObj.generator();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
