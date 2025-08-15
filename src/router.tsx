import { createBrowserRouter } from "react-router-dom";
import NotFound from "./pages/not-found";
import DashLayout from "./layout/dash";
import Lintel from "./pages/calculators/lintel";
import Home from "./pages/home";

import ContactMe from "./pages/contact-me";
import HowToUse from "./pages/how-to-use";
import Info from "./pages/info";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashLayout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/home", element: <Home /> },
      { path: "/contact-me", element: <ContactMe /> },
      { path: "/how-to-use", element: <HowToUse /> },
      { path: "/calculators/lintel", element: <Lintel /> },
      { path: "/info", element: <Info /> },
    ],
  },
]);
