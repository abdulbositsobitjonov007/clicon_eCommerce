import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
const HomePage = React.lazy(() => import("./pages/HomePage"))
const Favourites = React.lazy(() => import("./pages/Favourites"))
const CartPage = React.lazy(() => import("./pages/CartPage"))
const Register = React.lazy(() => import("./pages/Register"))
const SinglePage = React.lazy(() => import("./pages/SinglePage"))
const FilterPage = React.lazy(() => import("./pages/FilterPage"))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='favourites' element={<Favourites />} />
          <Route path='cart' element={<CartPage />} />
          <Route path='filter' element={<FilterPage/>}/>
          <Route path='register' element={<Register />} />
          <Route path='cart/:id' element={<SinglePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App