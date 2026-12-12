/** Types for the MicroPython WebAssembly port (the package ships none). */
declare module "@micropython/micropython-webassembly-pyscript/micropython.mjs" {
  export interface MicroPythonOptions {
    /** Bytes of Python heap (default 1 MB). */
    heapsize?: number;
    pystack?: number;
    /** Where to fetch micropython.wasm from (default: next to the script). */
    url?: string;
    /** true: stdout/stderr get a string per line; false: a Uint8Array of raw bytes per call. */
    linebuffer?: boolean;
    stdout?: (data: Uint8Array) => void;
    stderr?: (data: Uint8Array) => void;
  }
  export interface MicroPython {
    runPython(code: string): unknown;
    globals: { get(key: string): unknown; set(key: string, value: unknown): void; delete(key: string): void };
  }
  export function loadMicroPython(options?: MicroPythonOptions): Promise<MicroPython>;
}
