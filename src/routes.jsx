import App from "./App";
import Shop from "./Shop"; 
import Cart from './Cart'; 
import ErrorPage from "./ErrorPage"; 
import Home from './components/Home'

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "cart", element: <Cart /> },
    ]
  }
];


export default routes;