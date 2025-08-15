import {
  Box,
  useColorModeValue,
  Divider,
  Flex,
} from "@chakra-ui/react";
import React from "react";
import NavMenu from "./nav-menu/NavMenu";
import {
  lightBorder,
  darkBorder,
  darkBG,
  lightBG,
} from "../../styles/constants";
import Logo from "../../components/Logo";

interface SidebarProps {}

const Sidebar: React.FC<SidebarProps> = () => {
  return (
    <>
      <Box
        width={320}
        top={0}
        height={"100%"}
        position="fixed"
        alignItems="center"
        borderRightWidth={1}
        zIndex={1000}
        borderColor={useColorModeValue(lightBorder, darkBorder)}
        display={{ base: "none", sm: "none", md: "flex" }}
        flexDirection="column"
        bgColor={useColorModeValue(lightBG, darkBG)}
      >
        <Box pt={6} pb={6}>
          <Logo
            fontSize1={17}
            fontSize2={9}
            display="flex"
            imageHeight={"48px"}
          />
        </Box>
        <Box
          border="1px solid"
          borderRadius="4px"
          px={2}
          fontWeight={600}
          borderColor="blackAlpha.200"
          _dark={{
            bg:"gray.800",
            borderColor: "whiteAlpha.200",
          }}
        >
          NZS3604
        </Box>
        <Box h={5} />
        
        <Divider width="90%" />

        <Flex direction="column" justifyContent="space-between" h="100%">
          <NavMenu />
        </Flex>
      </Box>
    </>
  );
};

export default Sidebar;
