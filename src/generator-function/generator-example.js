// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*
// basic generator fundion

function* idMaker() {
  let index = 0;
  while (true) {
    try {
      yield index++;
    } catch (e) {
      console.log(`Error Log \\${e}\\`);
      return e;
    }
  }
}

const gen = idMaker();

console.log(gen.next().value); // 1
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.throw("error"));
console.log(gen.return().done);
console.log(gen.next().value);
