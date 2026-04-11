import { Box } from "@mui/material";
import MyVersionComponentContainer from "../../components/MyVersionComponent/MyVersionComponentContainer";

const MyVersionPage: React.FC = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        backgroundColor: "rgb(46, 91, 163)",
      }}
    >
      <MyVersionComponentContainer />
    </Box>
  );
};

export default MyVersionPage;
