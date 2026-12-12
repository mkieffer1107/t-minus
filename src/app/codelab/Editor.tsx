/**
 * A Python editor: CodeMirror 6 with the course's colors (CSS variables, so both themes work),
 * four-space indentation, ⌘/Ctrl+Enter to run, ⇧⌘/Ctrl+Shift+Enter to check, and Escape to leave
 * the editor so that Tab moves on to the next control instead of indenting.
 */
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { python } from "@codemirror/lang-python";
import { HighlightStyle, bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { EditorState, StateEffect, StateField, type Extension } from "@codemirror/state";
import { Decoration, EditorView, drawSelection, highlightActiveLine, keymap, lineNumbers, type DecorationSet } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword, t.operatorKeyword], color: "var(--accent)" },
  { tag: [t.bool, t.null, t.self], color: "var(--accent)" },
  { tag: [t.string, t.special(t.string)], color: "var(--w-3)" },
  { tag: [t.number], color: "var(--w-4)" },
  { tag: [t.comment, t.docString], color: "var(--text-3)", fontStyle: "italic" },
  { tag: [t.function(t.definition(t.variableName)), t.definition(t.className)], color: "var(--text)", fontWeight: "600" },
  { tag: t.invalid, color: "var(--bad)" },
]);

const theme = EditorView.theme({
  "&": { color: "var(--text)", backgroundColor: "transparent", fontSize: "0.86rem" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--font-mono)", lineHeight: "1.6", overflow: "auto" },
  ".cm-content": { padding: "0.55rem 0", caretColor: "var(--text)" },
  ".cm-line": { padding: "0 0.9rem 0 0.6rem" },
  ".cm-gutters": {
    backgroundColor: "transparent",
    color: "var(--text-3)",
    border: "none",
    borderRight: "1px solid var(--border)",
  },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 0.55rem 0 0.7rem", minWidth: "2.2rem", fontVariantNumeric: "tabular-nums" },
  ".cm-activeLine": { backgroundColor: "transparent" },
  "&.cm-focused .cm-activeLine": { backgroundColor: "var(--accent-soft)" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--text)", borderLeftWidth: "1.5px" },
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
    backgroundColor: "color-mix(in oklab, var(--accent) 22%, transparent)",
  },
  ".cm-matchingBracket": { backgroundColor: "transparent", outline: "1px solid var(--border-2)" },
  ".cm-line.cl-error-line": { backgroundColor: "var(--bad-soft)", boxShadow: "inset 2px 0 0 var(--bad)" },
});

// The line an error points at, marked until the code changes.
const setErrorLine = StateEffect.define<number | null>();
const errorLineField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(deco, tr) {
    if (tr.docChanged) deco = Decoration.none;
    for (const e of tr.effects) {
      if (!e.is(setErrorLine)) continue;
      const n = e.value;
      if (n === null || n < 1 || n > tr.state.doc.lines) deco = Decoration.none;
      else deco = Decoration.set([Decoration.line({ class: "cl-error-line" }).range(tr.state.doc.line(n).from)]);
    }
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});

export interface EditorHandle {
  focusLine(line: number): void;
  setDoc(code: string): void;
}

export interface EditorProps {
  initial: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onCheck: () => void;
  /** Leaving the editor with Escape focuses this element (so Tab moves on from there). */
  escapeTo: () => HTMLElement | null;
  errorLine?: number | null;
  label: string;
}

export const Editor = forwardRef<EditorHandle, EditorProps>(function Editor(props, ref) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  // Keep the latest callbacks without rebuilding the editor.
  const cb = useRef(props);
  cb.current = props;

  useEffect(() => {
    const extensions: Extension[] = [
      lineNumbers(),
      history(),
      drawSelection(),
      indentOnInput(),
      bracketMatching(),
      highlightActiveLine(),
      indentUnit.of("    "),
      EditorState.tabSize.of(4),
      python(),
      syntaxHighlighting(highlight),
      theme,
      errorLineField,
      keymap.of([
        { key: "Mod-Enter", run: () => (cb.current.onRun(), true) },
        { key: "Shift-Mod-Enter", run: () => (cb.current.onCheck(), true) },
        {
          key: "Escape",
          run: () => {
            const to = cb.current.escapeTo();
            if (!to) return false;
            to.focus();
            return true;
          },
        },
        indentWithTab,
        ...defaultKeymap,
        ...historyKeymap,
      ]),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) cb.current.onChange(u.state.doc.toString());
      }),
      EditorView.contentAttributes.of({ "aria-label": props.label, spellcheck: "false", autocapitalize: "off", autocorrect: "off" }),
    ];
    const v = new EditorView({ parent: host.current!, state: EditorState.create({ doc: props.initial, extensions }) });
    view.current = v;
    return () => {
      v.destroy();
      view.current = null;
    };
    // The editor is created once; `initial` only seeds it (setDoc replaces the text).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    view.current?.dispatch({ effects: setErrorLine.of(props.errorLine ?? null) });
  }, [props.errorLine]);

  useImperativeHandle(ref, () => ({
    focusLine(line) {
      const v = view.current;
      if (!v) return;
      const n = Math.max(1, Math.min(line, v.state.doc.lines));
      const l = v.state.doc.line(n);
      v.dispatch({ selection: { anchor: l.from, head: l.to }, scrollIntoView: true });
      v.focus();
    },
    setDoc(code) {
      const v = view.current;
      if (!v) return;
      v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: code } });
    },
  }), []);

  return <div ref={host} className="cl-editor" />;
});

export default Editor;
