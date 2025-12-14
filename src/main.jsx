import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";
import './index.css';
import Layout from "./components/Layout";
import Roadmaps from "./pages/Roadmaps";
import About from "./pages/About";
import Home from "./pages/Home";
import Events from "./pages/Events";
import LoginPage from "./pages/LoginPage";
import Protected from "./Protected";
import SignupPage from "./pages/SignUpPage";
import { Provider } from "react-redux";
import store from "./store/store";
import WebDevRoadmapPage from "./pages/WebD";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "events", element: <Events /> },
      {
        path: "roadmaps",
        element: (
          <Protected authentication={true}>
            <Roadmaps />
          </Protected>
        )
      },

      {
        path: "roadmaps/web-development",
        element: (
          <Protected authentication={true}>
            <WebDevRoadmapPage />
          </Protected>
        )
      },

      {
        path: "login",
        element: (
          <Protected authentication={false}>
            <LoginPage />
          </Protected>
        )
      },
      { path: "signup" , element : <SignupPage/>}
      
    ]
  }
]);

console.log("React app is mounting...");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={router}/> 
    </Provider>
  </StrictMode>
);


// import TestPage from "./test";
// createRoot(document.getElementById('root')).render(<TestPage />);
