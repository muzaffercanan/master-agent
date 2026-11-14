import React from "react";
import ReactDOM from "react-dom/client";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { StoreProvider } from "./state/store";
import { Layout } from "./components/Layout";
import { OverviewPage } from "./pages/Overview";
import { ProgramsPage } from "./pages/Programs";
import { ProfessorsPage } from "./pages/Professors";
import { ProfessorPage } from "./pages/Professor";
import { UniversitiesPage } from "./pages/Universities";
import { UniversityPage } from "./pages/University";
import { ProgramPage } from "./pages/Program";
import { CalendarPage } from "./pages/Calendar";
import { ProfilePage } from "./pages/Profile";
import { ComparePage } from "./pages/Compare";
import { TrackerPage } from "./pages/Tracker";
import { ChecklistPage } from "./pages/Checklist";
import { NotesPage } from "./pages/Notes";
import { NotFound } from "./pages/NotFound";
import { ErrorPage } from "./pages/ErrorPage";
// fonts ship with the app, so it reads the same without a network connection
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-ext-400.css";
import "@fontsource/ibm-plex-sans/latin-400-italic.css";
import "@fontsource/ibm-plex-sans/latin-ext-400-italic.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-ext-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-ext-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-ext-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-ext-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-ext-600.css";
import "./styles/base.css";
import "./styles/app.css";

// The long, text-heavy pages load on first visit instead of with the app.
const scholarships = () => import("./pages/Scholarships");
const country = () => import("./pages/Country");

// Hash routing works for local files and static hosting alike.
const router = createHashRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <OverviewPage /> },
      { path: "/programlar", element: <ProgramsPage /> },
      { path: "/hocalar", element: <ProfessorsPage /> },
      { path: "/okullar", element: <UniversitiesPage /> },
      { path: "/okul/:id", element: <UniversityPage /> },
      { path: "/program/:uni/:prog", element: <ProgramPage /> },
      { path: "/hoca/:uni/:id", element: <ProfessorPage /> },
      { path: "/ulkeler", lazy: () => country().then(m => ({ Component: m.CountriesPage })) },
      { path: "/ulke/:code", lazy: () => country().then(m => ({ Component: m.CountryPage })) },
      { path: "/burslar", lazy: () => scholarships().then(m => ({ Component: m.ScholarshipsPage })) },
      { path: "/burslar/bloke-hesap", lazy: () => scholarships().then(m => ({ Component: m.BlockedAccountPage })) },
      { path: "/burs/:id", lazy: () => scholarships().then(m => ({ Component: m.ScholarshipPage })) },
      { path: "/burs/:id/:prog", lazy: () => scholarships().then(m => ({ Component: m.FundedProgramPage })) },
      { path: "/takvim", element: <CalendarPage /> },
      { path: "/rankingler", lazy: () => import("./pages/Rankings").then(m => ({ Component: m.RankingsPage })) },
      { path: "/profil", element: <ProfilePage /> },
      { path: "/karsilastir", element: <ComparePage /> },
      { path: "/takip", element: <TrackerPage /> },
      { path: "/yapilacaklar", element: <ChecklistPage /> },
      { path: "/notlar", element: <NotesPage /> },
      { path: "/soru-cevap", lazy: () => import("./pages/QA").then(m => ({ Component: m.QAPage })) },
      { path: "/ara", lazy: () => import("./pages/Search").then(m => ({ Component: m.SearchPage })) },
      { path: "/dogrulanacaklar", lazy: () => import("./pages/Unverified").then(m => ({ Component: m.UnverifiedPage })) },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  </React.StrictMode>,
);
