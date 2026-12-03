import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import Login from "./components/Login";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./components/Dashboard";
import Fabrics from "./components/Fabrics";
import StockIn from "./components/StockIn";
import StockOut from "./components/StockOut";
import Reports from "./components/Reports";
import ScrollToTop from "./components/ScrollToTop";

export const Layout = () => {
  return (
    <>
      <ScrollToTop />
      <DashboardLayout />
      <div className="mt-16">
        <Outlet />
      </div>
      {/* <Footer /> */}
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "fabrics",
        element: <Fabrics />,
      },
      {
        path: "stock-in",
        element: <StockIn />,
      },
      {
        path: "stock-out",
        element: <StockOut />,
      },
      {
        path: "reports",
        element: <Reports />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
