import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter, Outlet } from 'react-router-dom';

import EventsPage from './pages/EventsPage'
import HomePage from './pages/HomePage'
import RegistrationPage from './pages/RegistrationPage'
import AboutPage from './pages/AboutPage'
import CodeAThon from './pages/hackathon/CodeAThon'
import Activate from './components/Activate'
import Page404 from "./pages/Page404.jsx";
import Gaming from "./pages/Gaming.jsx"
// import Sponsorship from './pages/Sponsorship.jsx';
import UnderDevelopment from "./pages/UnderDevelopment.jsx";

// Import ScrollToHash
import ScrollToHash from './components/ScrollToHash';

// Layout wrapper
const RootLayout = () => {
  return (
    <>
      <ScrollToHash />
      <App />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        path: "",
        element: <Activate />,
      },
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "events",
        element: <EventsPage />,
      },
      {
        path: "hackathon",
        element: <CodeAThon />,
      },
      {
        path: "gaming",
        element: <Gaming/>
      },
      {
        path: "register",
        element: <RegistrationPage />,
      },
      // {
      //   path: "sponsors",
      //   element: <Sponsorship/>
      // }
    ],
  },
  {
    path: "*",
    element: <Page404 />,
    // element: <UnderDevelopment />,
  },
]);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);