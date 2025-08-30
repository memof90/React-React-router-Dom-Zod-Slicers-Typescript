import { BrowserRouter, Route, Routes } from "react-router-dom"
import { FavoritesPage, IndexPage } from "./pages"
import { Layout } from "./layouts"



const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
        <Route path="/" element={<IndexPage />} index/>
        <Route path="/favorites" element={<FavoritesPage />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
