import { createContext, useContext, useMemo, useReducer } from "react";
import { archiveItems, chapters, profiles } from "./data/culture.js";

const GuideContext = createContext(null);
const initialState = { started: false, completed: [], selections: {}, archiveVisits: [], lastCompleted: null };

function reducer(state, action) {
  if (action.type === "START") return { ...state, started: true };
  if (action.type === "SELECT") return { ...state, selections: { ...state.selections, [action.slug]: action.value } };
  if (action.type === "COMPLETE") {
    return state.completed.includes(action.slug) ? state : { ...state, completed: [...state.completed, action.slug], lastCompleted: action.slug };
  }
  if (action.type === "VISIT_ARCHIVE") {
    return state.archiveVisits.includes(action.slug) ? state : { ...state, archiveVisits: [...state.archiveVisits, action.slug] };
  }
  if (action.type === "RESET") return initialState;
  return state;
}

function getResult(state) {
  const scores = Object.fromEntries(chapters.map((chapter) => [chapter.profile, 0]));
  chapters.forEach((chapter) => {
    if (state.completed.includes(chapter.slug)) scores[chapter.profile] += 2;
    if (state.selections[chapter.slug]) scores[chapter.profile] += 1;
  });
  state.archiveVisits.forEach((slug) => {
    const item = archiveItems.find((entry) => entry.slug === slug);
    const chapter = chapters.find((entry) => entry.slug === item?.chapter);
    if (chapter) scores[chapter.profile] += 1;
  });
  const lastProfile = chapters.find((chapter) => chapter.slug === state.lastCompleted)?.profile;
  const key = Object.entries(scores).sort((a, b) => b[1] - a[1] || Number(b[0] === lastProfile) - Number(a[0] === lastProfile))[0][0];
  return { key, ...profiles[key], scores };
}

export function GuideProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({
    state,
    result: getResult(state),
    progress: state.completed.length,
    start: () => dispatch({ type: "START" }),
    select: (slug, value) => dispatch({ type: "SELECT", slug, value }),
    complete: (slug) => dispatch({ type: "COMPLETE", slug }),
    visitArchive: (slug) => dispatch({ type: "VISIT_ARCHIVE", slug }),
    reset: () => dispatch({ type: "RESET" }),
  }), [state]);
  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>;
}

export function useGuide() {
  const value = useContext(GuideContext);
  if (!value) throw new Error("useGuide must be used inside GuideProvider");
  return value;
}
