import { Writable } from "node:stream";

const writable = new Writable({
  highWaterMark: 16,

  write(_chunk, _encoding, callback) {
    setTimeout(callback, 100);
  },
});

console.log("highWaterMark:", writable.writableHighWaterMark);

const canContinue = writable.write(Buffer.alloc(10));

console.log("First write:", canContinue);
console.log("Buffered:", writable.writableLength);

const canContinueAgain = writable.write(Buffer.alloc(10));

console.log("Second write:", canContinueAgain);
console.log("Buffered:", writable.writableLength);

writable.on("drain", () => {
  console.log("Drain emitted");
});

writable.end();
