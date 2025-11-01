import { Route, Routes } from "react-router-dom";
import Home from "../components/pages/Home";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
      id: 1,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} key={item.id} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
