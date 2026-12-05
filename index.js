"use strict";
const CM_PER_IN = 2.54;
const SEX_ADJUST_CM = 6.5; // half of the ~13 cm average male-female gap (Tanner et al. 1970)

function toCm(value, unit) {
  if (typeof value !== "number" || !isFinite(value) || value <= 0) throw new RangeError("height must be a positive number");
  if (unit === "cm") return value;
  if (unit === "in") return value * CM_PER_IN;
  throw new RangeError('unit must be "cm" or "in"');
}

// Mid-parental (target) height: parents' average, +6.5 cm for a boy, -6.5 cm for a girl.
function targetHeight({ father, mother, sex, unit = "cm" }) {
  if (sex !== "boy" && sex !== "girl") throw new RangeError('sex must be "boy" or "girl"');
  const mid = (toCm(father, unit) + toCm(mother, unit)) / 2;
  const cm = mid + (sex === "boy" ? SEX_ADJUST_CM : -SEX_ADJUST_CM);
  return { cm: Math.round(cm * 10) / 10, inches: Math.round((cm / CM_PER_IN) * 10) / 10 };
}

function formatFeetInches(inches) {
  const total = Math.round(inches);
  return `${Math.floor(total / 12)}'${total % 12}"`;
}

module.exports = { targetHeight, formatFeetInches, toCm };
