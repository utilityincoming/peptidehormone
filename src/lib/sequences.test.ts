import assert from "node:assert/strict";
import test from "node:test";
import { SEQUENCES } from "./sequences";

test("each sequence annotation points to a residue on its declared chain", () => {
  for (const sequence of SEQUENCES) {
    const chains = new Map<string | undefined, number>(
      sequence.chains?.map((chain) => [chain.id, chain.residues.length]) ??
        [[undefined, sequence.residues?.length ?? 0]],
    );
    function check(chain: string | undefined, position: number) {
      const length = chains.get(chain);
      assert.ok(length && Number.isInteger(position) && position >= 1 && position <= length,
        `${sequence.slug}: position ${position} on ${chain ?? "the single chain"}`);
    }
    for (const mark of sequence.marks) {
      for (const position of Array.isArray(mark.at) ? mark.at : [mark.at]) check(mark.chain, position);
      if (mark.to) check(mark.to.chain, mark.to.at);
    }
  }
});

import { backboneFasta, sequenceDifferences, sequenceFor } from "./sequences";

test("only shared registers align, with GLP-1 numbered from residue seven", () => {
  const glp = sequenceFor("glp-1")!;
  const sema = sequenceFor("semaglutide")!;
  assert.deepEqual(sequenceDifferences(glp,sema)?.changes,["8 · A → X","34 · K → R","37 · absent → G"]);
  assert.equal(sequenceDifferences(sema,sequenceFor("tirzepatide")!),null);
  assert.equal(sequenceDifferences(glp,sequenceFor("glucagon")!),null);
  assert.equal(sequenceFor("maridebart-cafraglutide"),undefined);
});

test("backbone files keep chains separate and withhold unsupported residue chemistry",()=>{
  for(const slug of ["cjc-1295","glutathione","semaglutide"]) assert.equal(backboneFasta(sequenceFor(slug)!),null);
  const insulin=backboneFasta(sequenceFor("insulin")!)!;
  assert.match(insulin, /^>insulin_A /);
  assert.match(insulin, /\n>insulin_B /);
  for(const seq of SEQUENCES){
    const file=backboneFasta(seq);
    if(file) assert.equal(file.split("\n").filter(line=>!line.startsWith(">")).join(""),seq.residues ?? seq.chains!.map(c=>c.residues).join(""));
  }
});
