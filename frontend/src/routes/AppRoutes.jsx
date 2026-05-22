import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "../pages/Dashboard";
import History from "../pages/History";
import Login from "../pages/Login";
import Register from "../pages/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: "historico", element: <History /> }
    ]
  },
  { path: "/login", element: <Login /> },
  { path: "/cadastro", element: <Register /> },
  { path: "*", element: <Navigate to="/" replace /> }
]);
