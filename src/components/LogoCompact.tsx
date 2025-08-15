import { Box, Image } from "@chakra-ui/react";
import React from "react";

interface LogoCompactProps {
  size: string | number;
  display: {};
  imageHeight: string | number;
}

const LogoCompact: React.FC<LogoCompactProps> = ({ size, imageHeight, display }) => {
  return (
    <>
      <Box
        filter="blur(6px)"
        alignItems="center"
        fontSize={size}
        
        display={display}
      >
        <Box fontWeight="bold">NZS3604</Box>
        <Box width="5px" />
        <Image
          src="/logos/standards-logo.png"
          height={imageHeight}
        ></Image>
      </Box>
    </>
  );
};

export default LogoCompact;
