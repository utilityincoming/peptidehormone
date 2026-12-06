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
