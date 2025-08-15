import { Box, Heading, VStack } from "@chakra-ui/react";
import React from "react";

interface DemoTagProps {}

const DemoTag: React.FC<DemoTagProps> = () => {
  return (
    <>
      <Heading
        size="sm"
        position="fixed"
        top={10}
        right={5}
        zIndex={10000}
        transform="rotate(45deg)"
        borderTop="1px"
        borderBottom="1px"
        color="red.500"
        _dark={{ color: "red.300" }}
      >
        <VStack>
          <Box>DEMO ONLY</Box>
          <Box>VERSION</Box>
        </VStack>
      </Heading>
    </>
  );
};

export default DemoTag;
