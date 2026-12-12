/**
 * The page's Python: MicroPython compiled to WebAssembly, in a Web Worker so that a runaway loop
 * cannot freeze the page (the page terminates this worker at the time limit). Each run loads a
 * fresh interpreter, so nothing leaks from one run into the next; the .wasm file is fetched once,
 * on the first run, and the browser's cache serves it after that.
 */
import { loadMicroPython } from "@micropython/micropython-webassembly-pyscript/micropython.mjs";
import wasmUrl from "@micropython/micropython-webassembly-pyscript/micropython.wasm?url";
import { executePlan, interpreterOptions, type CodePlan, type RunMessage } from "../../core/codelab";

const post = (m: RunMessage) => (self as unknown as Worker).postMessage(m);

self.onmessage = (e: MessageEvent<{ id: number; plan: CodePlan }>) => {
  void executePlan((sink) => loadMicroPython({ ...interpreterOptions(sink), url: wasmUrl }), e.data.id, e.data.plan, post);
};
