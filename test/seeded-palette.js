var assert = require("assert");
var randomColor = require("../randomColor");

var options = { seed: "hello", count: 4 };
var single = randomColor({ seed: 42 });
var palette = randomColor(options);

assert.deepStrictEqual(randomColor({ seed: "hello", count: 4 }), palette);
assert.strictEqual(randomColor({ seed: 42 }), single);
assert.deepStrictEqual(options, { seed: "hello", count: 4 });
assert.deepStrictEqual(randomColor(options), palette);
