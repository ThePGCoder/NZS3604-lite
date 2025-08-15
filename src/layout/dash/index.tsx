import {
  Box,
  useColorModeValue,
  useDisclosure,
} from "@chakra-ui/react";
import React from "react";

import MobileDrawer from "./Drawer";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Header2 from "./Header2";
import DemoTag from "../../components/DemoTag";

const DashLayout: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Header2 toggleDrawer={onOpen} />

      <MobileDrawer isOpen={isOpen} onClose={onClose} toggleDrawer={onClose} />
      <Sidebar />

      <Box
        backgroundImage={useColorModeValue(
          "linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)),url(/site2.jpg), ",
          "linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)),url(/site2.jpg)"
        )}
        backgroundSize="cover"
        ml={{ base: "none", sm: "none", md: 320 }}
        transition={"0.2s ease"}
        width={{ md: "calc(100% - 320px)" }}
        display="flex" flexDirection="column" minHeight="100vh"
        p={4}
        pt="64px"
      >
        <Outlet />
      </Box>
      <DemoTag/>
      <Footer />
    </>
  );
};

export default DashLayout;
