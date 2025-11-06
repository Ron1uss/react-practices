import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./pages/Root";
import HomePage from "./pages/home/HomoePage";
import SearchPage from "./pages/search/SearchPage";
import DetailsPage from "./pages/details/DetailsPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NoteFoundPage";
import { searchLoader } from "./pages/search/searchLoader";
import { detailsLoader } from "./pages/details/detailsLoader";
import { homeLoader } from "./pages/home/homeLoader";
import { IoPaperPlane } from "react-icons/io5";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <NotFoundPage/>,
    children: [
      {
        index: true, 
        element: <HomePage />,
        loader: homeLoader

      },
      {
        path: "/search", element: <SearchPage />, 
        loader: searchLoader
      },
      {
        path: "/packages/:name", 
        element: <DetailsPage />,
        loader: detailsLoader
      },
      {
        path: "about",
        element: <AboutPage />,
      },
    ]
  }
])

function App() {

  return <RouterProvider router={router}/>
}

export default App
