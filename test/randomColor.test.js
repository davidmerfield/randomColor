var assert = require("assert");
var randomColor = require("../randomColor");

["#EF1FE8", "#0000FF", "#FEC300", 55].forEach(function (hue) {
  var single = randomColor({ hue: hue, seed: 123, format: "hsvArray" });
  var palette = randomColor({ hue: hue, count: 2, seed: 123, format: "hsvArray" });
  var paletteHues = palette.map(function (color) {
    return color[0];
  });

  assert.deepStrictEqual(paletteHues, [single[0], single[0]], "Palette hue: " + hue);
});

var bluePalette = randomColor({ hue: "blue", count: 4, seed: 123, format: "hsvArray" });
assert.strictEqual(bluePalette.length, 4);
bluePalette.forEach(function (color) {
  assert(color[0] >= 178 && color[0] <= 257, "Blue palette hue: " + color[0]);
});
