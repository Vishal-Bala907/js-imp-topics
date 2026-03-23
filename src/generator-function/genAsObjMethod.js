class Foo {
  *generator() {
    yield 1;
    yield 2;
    yield 3;
  }
}

const foo = new Foo();
const gen = foo.generator();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
