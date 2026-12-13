import {test} from "node:test";
import assert from "node:assert/strict";
import {observe} from "./experiment";

test("one visitor, two questions and a return are distinct from reloads and third questions", () => {
  const first = observe(null,"visit",0);
  assert.deepEqual(first.events,["experiment_visitor","experiment_session"]);
  assert.deepEqual(observe(first.state,"visit",10).events,[]);
  const asker = observe(first.state,"ask",20);
  assert.deepEqual(asker.events,["experiment_asker"]);
  const second = observe(asker.state,"ask",1800020);
  assert.deepEqual(second.events,["experiment_session","experiment_return","experiment_second_question"]);
  assert.deepEqual(observe(second.state,"ask",1800021).events,[]);
  assert.deepEqual(observe(second.state,"visit",3600020).events,["experiment_session"]);
  assert.deepEqual(observe(second.state,"visit",28*86400000).events,first.events);
});
