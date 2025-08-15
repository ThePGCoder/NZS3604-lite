import { Flex, Box, useColorModeValue } from '@chakra-ui/react';
import React from 'react';
import { primary, secondary } from '../styles/constants';

interface PGCoderLogoProps {
    size: string;
}

const PGCoderLogo: React.FC<PGCoderLogoProps> = ({size}) => {
    return (
        <>
      <Flex alignItems="center">
        <Box
          fontSize={size == "xs" ? 15 : size == "s" ? 20 : size == "m" ? 30 : size == "l" ? 40 : 50}
          fontWeight="bold"
          color={useColorModeValue(primary, secondary)}
        >
          &#123;
        </Box>
        <Box
          fontSize={size == "xs" ? 15 : size == "s" ? 20 : size == "m" ? 30 : size == "l" ? 40 : 50}
          fontFamily="corinthia"
          color={useColorModeValue(primary, secondary)}
        >
          The
        </Box>
        <Box fontWeight="bold" fontSize={size == "xs" ? 15 : size == "s" ? 20 : size == "m" ? 30 : size == "l" ? 40 : 50} fontFamily="Krona One">
          PGCoder
        </Box>

        <Flex alignItems="center">
          <Box
            fontSize={size == "xs" ? 15 : size == "s" ? 10 : size == "m" ? 30 : size == "l" ? 40 : 50}
            fontWeight="bold"
            color={useColorModeValue(primary, secondary)}
          >
            ...
          </Box>

          <Box
            fontSize={size == "xs" ? 15 : size == "s" ? 20 : size == "m" ? 30 : size == "l" ? 40 : 50}
            fontWeight="bold"
            color={useColorModeValue(primary, secondary)}
          >
            &#125;
          </Box>
        </Flex>
      </Flex>
    </>
    );
};

export default PGCoderLogo;