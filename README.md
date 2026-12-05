# mid-parental-height

A tiny dependency-free JavaScript helper for the mid-parental (target) height formula: average the parents' heights, then add 6.5 cm for a boy or subtract 6.5 cm for a girl.

```js
const { targetHeight, formatFeetInches } = require("./index");

targetHeight({ father: 180, mother: 165, sex: "boy" });
// { cm: 179, inches: 70.5 }

targetHeight({ father: 70, mother: 64, sex: "girl", unit: "in" });
// { cm: 163.7, inches: 64.4 }

formatFeetInches(70.5); // 5'11"
```

## Notes

- The 6.5 cm adjustment is half of the roughly 13 cm average gap between adult men and women. Source for the method: Tanner JM, Goldstein H, Whitehouse RH, *Archives of Disease in Childhood* 1970;45(244):755-762 ([PubMed 5491878](https://pubmed.ncbi.nlm.nih.gov/5491878/)). The exact adjustment used in the original paper was not re-checked against its full text here.
- It is a statistical estimate of where a child may end up, not a diagnosis or medical advice. Individual results vary, and it pulls toward the average. For any growth concern, talk to a pediatrician.
- No prediction range is returned, because the commonly quoted range is not verified here.
- Throws `RangeError` for non-positive heights, an unknown unit, or an unknown sex.

## Tests

```
npm test
```

## Want a point-and-click version?

A write-up of how this and the other common formulas work, with sources, is in the [height prediction formulas explained](https://heightpredictorcalculator.com/height-prediction-formulas-explained/?utm_source=github&utm_medium=readme) guide (heightpredictorcalculator.com), which also links to the calculator itself.

MIT licensed.
