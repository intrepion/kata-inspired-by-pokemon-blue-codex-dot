import {instrumentAuthored} from "./instrument.mjs";
export default {plugins:[instrumentAuthored()],test:{include:["tests/**/*.test.ts"],setupFiles:["./tools/coverage/unit-snapshot.mjs"]}};
