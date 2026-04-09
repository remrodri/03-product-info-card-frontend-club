import { createBrowserRouter } from "react-router-dom";
import ChallangePage from "../pages/ChallengePage/ChallengePage";
import MyVersionPage from "../pages/MyVersionPage/MyVersionPage";

const AppRouter=createBrowserRouter([
    {
        path:"/",
        element:<ChallangePage/>
    },
    {
        path:"/my-version",
        element:<MyVersionPage/>
    }
])

export default AppRouter