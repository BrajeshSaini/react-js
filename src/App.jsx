import { BrowserRouter, Routes, Route, createBrowserRouter, RouterProvider } from 'react-router'
import { Home } from './pages/Home';
import { Header } from './components/Header';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ProductDetails } from './pages/ProductDetails';
import {Product} from './pages/Product';
import { Cart } from './pages/Cart';
import { ProtectedRoute } from './protectedRoute';
import PublicRoute from './publicRoute';
// import {PrivateRoute} from './protected-route/PrivateRoute';

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element : <Home />
//   },
//   {
//     path: '/login',
//     element : <Login />
//   },
//   {
//     path: '/signup',
//     element : <Signup />
//   },
//   {
//     path : 'product_details/:id',
//     element : <ProductDetails />
//   }
// ])

function App() {

  // return <RouterProvider router={router} />;

  return (
    <>

      {/* Browser Router from "react-router-dom" for navigation */}
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/products' element={<Product />} />

          <Route element={<PublicRoute/>}>
          
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/cart" element={<Cart />} />
          </Route>

          
           {/* Protected */}
          {/* <Route
            path="/cart"
            element={
              <PrivateRoute >

                <Cart />
              </PrivateRoute>
              
            }
          /> */}
          
          <Route path="/" element={<ProductDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
