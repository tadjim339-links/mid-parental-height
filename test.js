const test = require("node:test");
const assert = require("node:assert");
const { targetHeight, formatFeetInches } = require("./index");
test("boy, cm", () => assert.deepStrictEqual(targetHeight({ father: 180, mother: 165, sex: "boy" }), { cm: 179, inches: 70.5 }));
test("girl, cm", () => assert.strictEqual(targetHeight({ father: 180, mother: 165, sex: "girl" }).cm, 166));
test("inches input", () => assert.strictEqual(targetHeight({ father: 70, mother: 64, sex: "boy", unit: "in" }).cm, 176.7));
test("feet/inches", () => assert.strictEqual(formatFeetInches(70.5), "5'11\""));
test("bad input", () => {
  assert.throws(() => targetHeight({ father: -1, mother: 160, sex: "boy" }), RangeError);
  assert.throws(() => targetHeight({ father: 170, mother: 160, sex: "x" }), RangeError);
});
