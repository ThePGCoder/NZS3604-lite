import { HStack, VStack, Box, Image, Divider } from "@chakra-ui/react";
import React from "react";

interface SolutionElementProps {
  solutionSize: string;
  solutionImage: string;
}

const SolutionElement: React.FC<SolutionElementProps> = ({
  solutionSize,
  solutionImage,
}) => {
  return (
    <>
      <HStack justifyContent="space-between" py={1}>
        <VStack>
          <Box>{solutionSize}</Box>
        </VStack>
        <Image src={solutionImage} h={"100px"} />
        
      </HStack>
      <Divider/>
    </>
  );
};

export default SolutionElement;
