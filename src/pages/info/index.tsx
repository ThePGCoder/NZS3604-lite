import React from "react";
import { Box, Center, Code, Heading, Image, VStack } from "@chakra-ui/react";
import { useLocation } from "react-router-dom";

interface InfoProps {}

const Info: React.FC<InfoProps> = () => {
  const { state } = useLocation();
  const { title, description, imageUrl, width } = state;
  return (
    <>
      <VStack gap={4} pb={100}>
        <Heading size="md">{title}</Heading>
        <Box fontSize="sm">{description}</Box>
        {imageUrl.map((item: any, index: any) => (
          <Box key={index}>
            <Image src={item.imageUrl} key={index} w={width}></Image>
            <Center pt={2}><Code>{item.caption}</Code></Center>
          </Box>
        ))}
      </VStack>
    </>
  );
};

export default Info;
