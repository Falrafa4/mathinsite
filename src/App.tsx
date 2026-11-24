import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import MaterialPage from "./pages/MaterialPage"
import NotFoundPage from "./pages/NotFoundPage"
import PageMetadata from "./seo/PageMetadata"

function App() {
  return (
    <>
      <PageMetadata />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materi/:slug" element={<MaterialPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
