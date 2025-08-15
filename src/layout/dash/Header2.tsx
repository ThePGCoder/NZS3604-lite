import {
  Box,
  IconButton,
  useColorModeValue,
} from "@chakra-ui/react";
import React from "react";
import {
  darkBG,
  darkBorder,
  lightBG,
  lightBorder,
} from "../../styles/constants";
import LogoCompact from "../../components/LogoCompact";
import ThemeToggle from "../../components/ThemeToggle";
import { Icon } from "@iconify/react";

interface Header2Props {
  toggleDrawer: () => void;
}

const Header2: React.FC<Header2Props> = ({ toggleDrawer }) => {
  return (
    <Box
      position="fixed"
      display="flex"
      px={2}
      justifyContent="space-between"
      alignItems="center"
      w="100%"
      zIndex={1000}
      bg={lightBG}
      h={50}
      borderBottomWidth={1}
      borderColor={useColorModeValue(lightBorder, darkBorder)}
      _dark={{ bg: darkBG }}
    >
      <IconButton aria-label="drawer-button" onClick={toggleDrawer} size="sm">
        <Icon icon="ri:menu-3-line" height={20} />
      </IconButton>
      <Box display={{ base: "flex", sm: "flex", md: "none" }}>
        <LogoCompact size="md" imageHeight="18px" display="flex" />
      </Box>
      <ThemeToggle />
    </Box>
  );
};

export default Header2;
