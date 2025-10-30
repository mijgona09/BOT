// import Home from './components/home';
// import About from './components/about';
// import Contact from './components/contact';
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import Layout from "./components/layout/layout";
import Home from "./components/home";
import "./App.css"


const App = () => {
const router = createBrowserRouter([{
  
    path: "/",  
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      // {
      //   path: "/about",
      //   element: <About/>,
      // },
      // {
      //   path: "contact",
      //   element: <Contact/>,
      // },
    ],
}]);
  return (
  <RouterProvider router={router}/>
  );
}

export default App;
