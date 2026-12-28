import { test } from "node:test";
import assert from "node:assert/strict";
import { positive, molar, dilution, significant } from "./bench";

test("mass, moles and molarity use consistent units", () => {
  assert.deepEqual(molar(1,2,1000),{amount:1,concentration:0.5});
  assert.equal(molar(1,0,1),null);
  assert.equal(molar(1,1,Number.MIN_VALUE),null);
  for (const v of ["", "-1", "0", "Infinity", "0x20", "1e999"]) assert.ok(Number.isNaN(positive(v)));
  assert.equal(positive("1e-4"),0.0001);
  assert.equal(significant(0.5,3),"0.500");
});

test("serial dilution keeps full precision between steps",()=>{
  assert.deepEqual(dilution(1,2,3),[0.5,0.25,0.125]);
  for (const v of [0,1,-1,Infinity]) assert.deepEqual(dilution(1,v,4),[]);
  for (const v of [0,1.5,13,1e9]) assert.deepEqual(dilution(1,2,v),[]);
});
