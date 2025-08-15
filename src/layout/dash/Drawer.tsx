import {
  Box,
  Center,
  Drawer,
  DrawerContent,
  DrawerOverlay,
  useColorModeValue,
  Divider,
  Flex,
} from "@chakra-ui/react";
import React from "react";
import NavMenu from "./nav-menu/NavMenu";
import Logo from "../../components/Logo";
import { lightBG, darkBG, primary } from "../../styles/constants";

interface DrawerProps {
  isOpen: any;
  onClose: any;
  toggleDrawer: any;
}

const MobileDrawer: React.FC<DrawerProps> = ({
  onClose,
  isOpen,
  toggleDrawer,
}) => {
  return (
    <>
      <Drawer onClose={onClose} isOpen={isOpen} placement="left">
        <DrawerOverlay />
        <DrawerContent
          bg={useColorModeValue(lightBG, darkBG)}
          alignItems="center"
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
            borderColor="blackAlpha.200"
            _dark={{
              bg: "gray.800",
              borderColor: "whiteAlpha.200",
            }}
          >
            NZS3604
          </Box>
          <Box h={5} />
          <Divider width="90%" />

          <Flex direction="column" justifyContent="space-between" h="100%">
            <NavMenu toggleDrawer={toggleDrawer} />
            <Center>
              <Box display="flex" fontSize="0.75rem">
                <Box color={primary}>&nbsp;&#123;</Box>
                <Box fontStyle="italic" fontFamily="corinthia">
                  the
                </Box>
                <Box fontWeight="bold" fontSize="0.75rem">
                  PGCoder
                </Box>
                <Box color={primary}>...&#125;</Box>
              </Box>
            </Center>
          </Flex>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default MobileDrawer;
