import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router"

import { Layout } from "@/components/layout/Layout"

const HomePage = lazy(() =>
  import("@/pages/HomePage").then((module) => ({ default: module.HomePage }))
)
const NotdienstPage = lazy(() =>
  import("@/pages/NotdienstPage").then((module) => ({
    default: module.NotdienstPage,
  }))
)
const LeistungenPage = lazy(() =>
  import("@/pages/LeistungenPage").then((module) => ({
    default: module.LeistungenPage,
  }))
)
const WartungPage = lazy(() =>
  import("@/pages/WartungPage").then((module) => ({
    default: module.WartungPage,
  }))
)
const GewerbePage = lazy(() =>
  import("@/pages/GewerbePage").then((module) => ({
    default: module.GewerbePage,
  }))
)
const UeberUnsPage = lazy(() =>
  import("@/pages/UeberUnsPage").then((module) => ({
    default: module.UeberUnsPage,
  }))
)
const KontaktPage = lazy(() =>
  import("@/pages/KontaktPage").then((module) => ({
    default: module.KontaktPage,
  }))
)
const ImpressumPage = lazy(() =>
  import("@/pages/ImpressumPage").then((module) => ({
    default: module.ImpressumPage,
  }))
)
const DatenschutzPage = lazy(() =>
  import("@/pages/DatenschutzPage").then((module) => ({
    default: module.DatenschutzPage,
  }))
)
const AgbPage = lazy(() =>
  import("@/pages/AgbPage").then((module) => ({ default: module.AgbPage }))
)
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((module) => ({
    default: module.NotFoundPage,
  }))
)

function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="flex min-h-[60dvh] items-center justify-center">
            <span className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        }
      >
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="notdienst" element={<NotdienstPage />} />
            <Route path="leistungen" element={<LeistungenPage />} />
            <Route path="wartung" element={<WartungPage />} />
            <Route path="gewerbe" element={<GewerbePage />} />
            <Route path="ueber-uns" element={<UeberUnsPage />} />
            <Route path="kontakt" element={<KontaktPage />} />
            <Route path="impressum" element={<ImpressumPage />} />
            <Route path="datenschutz" element={<DatenschutzPage />} />
            <Route path="agb" element={<AgbPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
