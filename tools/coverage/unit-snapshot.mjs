import {afterAll} from "vitest";
import {writeFileSync} from "node:fs";
import {randomUUID} from "node:crypto";
import {join} from "node:path";
afterAll(() => {
  if (!globalThis.__coverage__ || !Object.keys(globalThis.__coverage__).length) {
    throw Error("Missing instrumented unit coverage");
  }
  writeFileSync(join(process.env.TIDEBOUND_COVERAGE_DIR,"unit-"+randomUUID()+".json"),
    JSON.stringify([globalThis.__coverage__]));
});
