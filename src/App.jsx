import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Errorpage from "./pages/Errorpage";
import Login from "./pages/Login";
import RootLayout from "./pages/RootLayout";
import Register from "./pages/Register";
import Results from "./pages/Results";
import Candidates from "./pages/Candidates";
import Congrats from "./pages/Congrats";
import ElectionDetails from "./pages/ElectionDetails";
import Elections from "./pages/Elections";
import Logout from "./pages/Logout";

import "./App.css";
import Home from "./pages/Home";
import CandidateList from "./pages/CandidateList";
import PartyList from "./pages/PartyList";
import Dashboard from "./pages/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Errorpage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "results",
        element: <Results />,
      },
      {
        path: "candidates-list",
        element: <CandidateList />,
      },
      {
        path: "parties",
        element: <PartyList />,
      },
      {
        path: "candidate/:id",
        element: <Candidates />,
      },
      {
        path: "congrats",
        element: <Congrats />,
      },
      {
        path: "elections/:id",
        element: <ElectionDetails />,
      },
      {
        path: "elections",
        element: <Elections />,
      },
      {
        path: "logout",
        element: <Logout />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
    ],
  },
]);
const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
