import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import { Layout } from "./components/Layout"
import Links from "./pages/Links"
import QrCodes from "./pages/QrCodes"
import PageNotFound from "./pages/PageNotFound"

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="links" element={<Links />} />
        <Route path="qr-codes" element={<QrCodes />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default App
