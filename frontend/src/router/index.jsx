import { createBrowserRouter } from "react-router";
import App from "../App.jsx"
import AddImage from "../pages/AddImage";
const router = createBrowserRouter([
    {
        path:"/",
        element:<App />
    },

    {
        path:"add-image",
        element:<AddImage />
    }
])

export default router