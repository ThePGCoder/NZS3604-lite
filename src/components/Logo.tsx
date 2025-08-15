import { Box, Flex, Image, useColorModeValue } from "@chakra-ui/react";
import React from "react";
import { primary, secondary } from "../styles/constants";

interface LogoProps {
  fontSize1: string | number;
  fontSize2: string | number;
  imageHeight?: string | number;
  display?: {};
}

const Logo: React.FC<LogoProps> = ({
  fontSize1,
  fontSize2,
  display,
  imageHeight,
}) => {
  return (
    <>
      <Flex display={display} alignItems="center" fontSize={fontSize1}>
        <Image src="/logos/standards-logo.png" height={imageHeight}></Image>
        <Box w={2} />
        <Flex flexDirection="column" lineHeight={1} textAlign="center">
          <Box fontSize={fontSize1} fontWeight="bold">
            STANDARDS
          </Box>
          <Box fontSize={fontSize1} fontWeight="bold">
            NEW ZEALAND
          </Box>
          <Box
            fontSize={fontSize2}
            color={useColorModeValue(primary, secondary)}
            fontWeight="bold"
          >
            TE MANA TAUTIKANGA
          </Box>
          <Box
            fontSize={fontSize2}
            color={useColorModeValue(primary, secondary)}
            fontWeight="bold"
          >
            O AOTEAROA
          </Box>
        </Flex>
      </Flex>
    </>
  );
};

export default Logo;
