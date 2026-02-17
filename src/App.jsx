import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Pages
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import Order from "./pages/Order/Order";
import AllProducts from "./pages/AllProducts/Allproducts";
import Dashboard from "./pages/Admin/dashboard/Dashboard";
import NoPage from "./pages/404/NoPage";
import Login from "./pages/Registeration/Login";
import Siginup from "./pages/Registeration/Siginup";
import Productinfo from "./pages/Productinfo/Productinfo";
import Checkout from "./pages/Checkout/checkout";

// Context & Protected Routes
import State from "./context/State";
import { ProtectedRoute } from "./protectedRoute/ProtectedRoute";
import { ProtectedRouteForAdmin } from "./protectedRoute/ProtectedRouteForAdmin";
import { PublicRoute } from "./PublicRoute/PublicRoute";

function App() {
  return (
    <State>
      <Router>
        <Routes>
          {/* --- PUBLIC ROUTES (Sab ke liye) --- */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/productinfo/:id" element={<Productinfo />} />
          <Route path="/cart" element={<Cart />} />

          {/* --- AUTH ROUTES (Sirf unke liye jo login nahi hain) --- */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Siginup />
              </PublicRoute>
            }
          />

          {/* --- USER PROTECTED ROUTES (Sirf logged-in users ke liye) --- */}
          <Route
            path="/order"
            element={
              <ProtectedRoute>
                <Order />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          {/* --- ADMIN PROTECTED ROUTE (Sirf Admin ke liye) --- */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRouteForAdmin>
                <Dashboard />
              </ProtectedRouteForAdmin>
            }
          />

          {/* --- 404 PAGE --- */}
          <Route path="*" element={<NoPage />} />
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </Router>
    </State>
  );
}

export default App;