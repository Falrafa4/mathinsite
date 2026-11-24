import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./pages/Home"
import MaterialPage from "./pages/MaterialPage"
import NotFoundPage from "./pages/NotFoundPage"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/materi/:slug" element={<MaterialPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
