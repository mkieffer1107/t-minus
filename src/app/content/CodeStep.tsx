/**
 * A coding exercise in a lab step (```code-step). Until it scrolls into view this is only the
 * starter code, as text; then the editor loads (CodeMirror, a lazy chunk), and Python itself (a Web
 * Worker with MicroPython's .wasm) loads on the first Run or Check. See src/app/codelab/.
 */
import { Component, Suspense, lazy, type ReactNode } from "react";
import type { CodeStepBlock } from "../../core/types";
import { useSeen } from "../ui/primitives";
import "../codelab/codelab.css";
import { useContent } from "./Blocks";

const CodePanel = lazy(() => import("../codelab/CodePanel"));

function Placeholder({ block, note }: { block: CodeStepBlock; note?: ReactNode }) {
  return (
    <div className="cl cl-placeholder">
      <div className="cl-frame">
        <div className="cl-head">
          <span className="cl-label">Python</span>
          {note && <span className="cl-keys">{note}</span>}
        </div>
        <pre className="cl-static">
          <code>{block.starter}</code>
        </pre>
      </div>
    </div>
  );
}

class Boundary extends Component<{ block: CodeStepBlock; children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <Placeholder
          block={this.props.block}
          note={
            <>
              The editor could not load.{" "}
              <button type="button" className="link-btn" onClick={() => location.reload()}>
                Reload the page
              </button>
            </>
          }
        />
      );
    }
    return this.props.children;
  }
}

export function CodeStep({ block }: { block: CodeStepBlock }) {
  const ctx = useContent();
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="cl-host" data-code-step={block.id}>
      {seen ? (
        <Boundary block={block}>
          <Suspense fallback={<Placeholder block={block} note="Loading the editor" />}>
            <CodePanel block={block} lessonId={ctx.lessonId} />
          </Suspense>
        </Boundary>
      ) : (
        <Placeholder block={block} />
      )}
    </div>
  );
}
