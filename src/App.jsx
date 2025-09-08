import { Routes } from "react-router-dom";
import Navbar from "./components/Navbar"
import { Route } from "react-router-dom";
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OpenRoute from "./components/Auth/OpenRoute";
import PrivateRoute from "./components/Auth/PrivateRoute";
import VerifyEmail from "./pages/VerifyEmail";
import AddProduct from "./pages/AddProduct";

const App = () => {
  return (<div >
        <div className="bg-slate-900">
          <Navbar/>
        </div>
        <Routes>
           <Route path="/" element={
            <PrivateRoute>
              <Home/>
            </PrivateRoute>
          } /> 
          <Route path="/cart" element={
            <PrivateRoute>
              <Cart/>
            </PrivateRoute>
          } />

          <Route path="/add-product" element={
            <PrivateRoute>
              <AddProduct/>
            </PrivateRoute>
          } />

          <Route path="/verify-email" element={
            <OpenRoute>
              <VerifyEmail/>
            </OpenRoute>
          } />
          <Route  path="/login" element={
            <OpenRoute>
              <Login/>
            </OpenRoute>
          } />
          <Route path="/signup" element={
            <OpenRoute>
              <Signup/>
            </OpenRoute>
          } />

        </Routes>
  </div>)
};

export default App;
