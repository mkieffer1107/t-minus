/**
 * Bun worker for `bun run check` and the tests: runs one code-step plan in MicroPython (the same
 * WebAssembly build the site ships) and posts the result. The parent kills it at the time limit.
 */
import { loadMicroPython } from "@micropython/micropython-webassembly-pyscript/micropython.mjs";
import { executePlan, interpreterOptions, type CodePlan } from "../core/codelab";

declare const self: Worker;

self.onmessage = (e: MessageEvent<{ id: number; plan: CodePlan }>) => {
  void executePlan((sink) => loadMicroPython(interpreterOptions(sink)), e.data.id, e.data.plan, (m) => self.postMessage(m));
};
