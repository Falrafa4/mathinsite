import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./pages/Home"
import MaterialPage from "./pages/MaterialPage"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/materi/:slug" element={<MaterialPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
