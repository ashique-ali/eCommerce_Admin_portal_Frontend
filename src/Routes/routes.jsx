import { Routes, Route } from "react-router-dom";
import Login from "../Pages/Login/Login.jsx";
import Home from "../Pages/Home/index.jsx";
import Dashboard from "../Pages/Dashboard/Dashboard.jsx";
import Register from "../Pages/Users/User.jsx";
import Overview from "../Pages/Overview/Overview.jsx";
import Settings from "../Pages/Settings/Settings.jsx";
import Collections from "../Pages/Collections/Collections.jsx";
export default function AppRouter() {
  const routeData = [
    {
      path: "/",
      element: <Register />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/home",
      element: <Home />,
    },
    {
      path: "/admin",
      element: <Dashboard />,
      children: [
        { path: "overview", element: <Overview /> },
        { path: "collections", element: <Collections /> },
        { path: "settings", element: <Settings /> },
      ],
    },
  ];

  return (
    <Routes>
      {routeData.map((item) => (
        <Route key={item.path} path={item.path} element={item.element}>
          {item.children?.map((child) => (
            <Route key={child.path} path={child.path} element={child.element} />
          ))}
        </Route>
      ))}
    </Routes>
  );
}
