import { createBrowserRouter } from "react-router-dom";
import { LibraryProvider } from "./context/LibraryContext";
import { RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import MyLibrary from "./pages/MyLibrary";
import BookDetails from "./pages/BookDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "explore", element: <Explore /> },
      { path: "mylibrary", element: <MyLibrary /> },
      { path: "books/:id", element: <BookDetails /> },
    ],
  },
]);

const App = () => {
  return (
    <LibraryProvider>
      <RouterProvider router={router} />
    </LibraryProvider>
  );
};

export default App;
