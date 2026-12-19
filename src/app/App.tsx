import { Component, lazy, Suspense, useLayoutEffect, type ComponentType, type ReactNode } from "react";
import { HomePage } from "./pages/Home";
import { Link, useRoute } from "./router";
import { pageRendered } from "./scrollMemory";
import { Shell } from "./Shell";
import { useReady } from "./store";
import { CommandPalette } from "./ui/CommandPalette";
import { Empty, Spinner } from "./ui/primitives";

// Only Home comes with the first download. Every other page is its own file, fetched the first time it is
// opened (and with it whatever only that page needs: the maths typesetter, the problem engine, the figures' frame).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function page<M, K extends { [P in keyof M]: M[P] extends ComponentType<any> ? P : never }[keyof M]>(load: () => Promise<M>, name: K): M[K] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return lazy(() => load().then((m) => ({ default: m[name] as ComponentType<any> }))) as unknown as M[K];
}
const coursePages = () => import("./pages/Course");
const miscPages = () => import("./pages/Misc");
const practicePages = () => import("./pages/Practice");
const MapPage = page(coursePages, "MapPage");
const PartPage = page(coursePages, "PartPage");
const ContentsPage = page(() => import("./pages/Contents"), "ContentsPage");
const FiguresPage = page(() => import("./pages/Figures"), "FiguresPage");
const GlossaryPage = page(() => import("./pages/Glossary"), "GlossaryPage");
const LessonPage = page(() => import("./pages/Lesson"), "LessonPage");
const LabsPage = page(miscPages, "LabsPage");
const LogPage = page(miscPages, "LogPage");
const SettingsPage = page(miscPages, "SettingsPage");
const WidgetGallery = page(miscPages, "WidgetGallery");
const DrillPage = page(practicePages, "DrillPage");
const MixPage = page(practicePages, "MixPage");
const FrrPage = page(practicePages, "FrrPage");
const PracticePage = page(practicePages, "PracticePage");
const ReviewPage = page(practicePages, "ReviewPage");

/** A broken page should say so, not go blank. Progress is never at risk: it is already saved. */
class PageBoundary extends Component<{ resetKey: string; children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="page page-narrow">
        <Empty title="This page hit a problem" icon="alert">
          <p>{this.state.error.message}</p>
          <p style={{ marginTop: "0.6rem" }}>
            Your progress is safe. <Link to="/" className="text-link">Back to Home</Link> or{" "}
            <button className="link-btn" onClick={() => location.reload()}>reload the page</button>.
          </p>
        </Empty>
      </div>
    );
  }
}

export function App() {
  const route = useRoute();
  // Only whether progress has loaded: the App (and so the page element it creates) does not re-render on
  // every event. Pages that show progress subscribe to it themselves.
  const ready = useReady();
  // From here on the page on screen is this route's: its place may be saved to this history entry.
  useLayoutEffect(() => {
    if (ready) pageRendered();
  }, [route, ready]);
  if (!ready) return <Spinner />;
  const id = route.params.id ?? "";
  let view;
  switch (route.name) {
    case "home":
      view = <HomePage />;
      break;
    case "contents":
      view = <ContentsPage />;
      break;
    case "map":
      view = <MapPage />;
      break;
    case "part":
      view = <PartPage id={id} />;
      break;
    case "lesson":
      view = <LessonPage id={id} />;
      break;
    case "practice":
      view = <PracticePage key={id} id={id} />;
      break;
    case "review":
      view = <ReviewPage />;
      break;
    case "mix":
      view = <MixPage />;
      break;
    case "drill":
      view = <DrillPage key={id} id={id} />;
      break;
    case "frr":
      view = <FrrPage key={id} id={id} />;
      break;
    case "glossary":
      view = <GlossaryPage id={route.params.id} />;
      break;
    case "labs":
      view = <LabsPage />;
      break;
    case "figures":
      view = <FiguresPage />;
      break;
    case "log":
      view = <LogPage />;
      break;
    case "settings":
      view = <SettingsPage />;
      break;
    case "widgets":
      view = <WidgetGallery folder={route.params.id} />;
      break;
    default:
      view = (
        <div className="page">
          <Empty title="There is no page here" icon="compass">
            <Link to="/" className="text-link">Back to Home</Link>
          </Empty>
        </div>
      );
  }
  return (
    <>
      <Shell>
        <PageBoundary resetKey={route.path}>
          <Suspense fallback={<Spinner />}>{view}</Suspense>
        </PageBoundary>
      </Shell>
      <CommandPalette />
    </>
  );
}
