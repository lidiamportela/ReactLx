import { useState } from "react";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import FrontOffice from "./components/layouts/FrontOffice";
import ErrorPage from "./pages/ErrorPage";
import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";
import GiftsPage from "./pages/GiftsPage";
import GiftDetail from "./pages/GiftDetail";
import RickAndMortyPage from "./pages/RickAndMortyPage";
import Holidays from "./pages/Holidays";
import Signup from "./pages/auth/Signup";
import AddPlace from "./pages/AddPlace";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <FrontOffice />,
    // errorElement: <ErrorPage />, //caso o próprio layout falhe
    children: [
      {
        // errorElement: <ErrorPage />, //erros de cód nas pág's ficam dentro do layout
        children: [
          { path: "/", element: <Homepage /> },
          { path: "/content", element: <ContentPage /> },
          { path: "/courses", element: <CoursesList /> },
          { path: "/course-detail/:name", element: <CourseDetail /> },
          { path: "/gifts", element: <GiftsPage /> },
          { path: "/gift-detail/:id", element: <GiftDetail /> },
          { path: "/rick-and-morty", element: <RickAndMortyPage /> },
          { path: "/Holidays", element: <Holidays /> },
          { path: "/registo", element: <Signup /> },
          { path: "/add-place", element: <AddPlace /> },
          { path: "*", element: <ErrorPage /> }, //endereços q não existem
        ],
      },
    ],
  },
]);

function App() {

  return <RouterProvider router={routes} />

}

export default App;