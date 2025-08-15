import { Box, useColorModeValue } from "@chakra-ui/react";
import React, { ReactNode } from "react";
import {
  
  darkBorder,

  darkCard,

  
  lightBorder,
  lightCard,
  
} from "../styles/constants";

interface CustomCardProps {
  children: ReactNode;
  maxW?: any;
  width?: any;
  padding?: any;
  margin?: any;
  px?: any;
}

const CustomCard: React.FC<CustomCardProps> = ({ children, maxW, width, padding, margin, px }) => {
  return (
    <>
      <Box
        border="1px solid"
        px={px}
        backdropFilter="blur(10px)"
        borderRadius={8}
        borderColor={useColorModeValue(lightBorder, darkBorder)}
        boxShadow={useColorModeValue("lg","")}
        bg={useColorModeValue(lightCard, darkCard)}
        width={width}
        maxW={maxW}
        padding={padding}
        margin={margin}
      >
        {children}
      </Box>
    </>
  );
};

export default CustomCard;
