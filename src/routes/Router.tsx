import { createBrowserRouter, Navigate } from "react-router-dom";
import Dashboard from "../Pages/Dashboard";
import Signin from "../Pages/Signin";
import Signup from "../Pages/Signup";
import ProtectedRoute from "../components/ProtectedRoute";
import Wrapper from "../layout/Wrapper";
import AddProduct from "../Pages/AddProduct";
import ProductList from "../Pages/ProductList";

const Router = createBrowserRouter([
  { path: "/", element: <Signin /> },
  { path: "/sign-in", element: <Signin /> },
  { path: "/sign-up", element: <Signup /> },
  {
    path: "/admin",
    element: <ProtectedRoute />,
    children: [
      {
        path: "",
        element: <Wrapper />,
        children: [
          {
            path: "",
            element: <Dashboard />,
          },
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "add-product",
            element: <AddProduct />,
          },
          {
            path: "product-list",
            element: <ProductList />,
          },
        ],
      },
    ],
  },
]);

export default Router;
