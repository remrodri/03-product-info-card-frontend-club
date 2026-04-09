import { RouterProvider } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import { ThemeProvider } from "@mui/material";
import AppTheme from "./theme/Apptheme";

function App() {
  return (
    <ThemeProvider theme={AppTheme}>
      <RouterProvider router={AppRouter} />
    </ThemeProvider>
  );
}

export default App;
