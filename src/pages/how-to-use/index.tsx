import React, { useContext, useEffect } from "react";
import { ActiveRouteContext } from "../../hooks/activeRouteContext";
import {
  Box,
  Center,
  Code,
  Flex,
  Heading,
  IconButton,
  Image,
  VStack,
} from "@chakra-ui/react";
import { Icon } from "@iconify/react";
import CustomCard from "../../components/CustomCard";
import CustomButton from "../../components/CustomButton";
import { useNavigate } from "react-router-dom";

const HowToUse: React.FC = () => {
  const { changeActiveRoute } = useContext(ActiveRouteContext);
  const navigate = useNavigate();

  useEffect(() => {
    changeActiveRoute("How To Use");
    window.scrollTo(0, 0);
  }, []);

  return (
    <Center pb={100}>
      <CustomCard padding={6}>
        <VStack
         
          spacing={6}
        >
          <Box w="100%">
            <Heading size="md" pb={4}>
              Step 1: Complete the Form
            </Heading>

            Navigate using the fixed side menu on desktop.
            <p>
              On mobile, open the menu by pressing&nbsp;
              <IconButton aria-label="Open menu" size="xs">
                <Icon icon="ri:menu-3-line" height={20} />
              </IconButton>
              .
            </p>
            <p>
              Select <Code>Calculators</Code> from the dropdown, then choose{" "}
              <Code>Lintel</Code>.
            </p>
            <p>Ensure all fields in the form are completed.</p>

            <Heading size="md" pt={8} pb={4}>
              Understanding the Inputs
            </Heading>

            <Box fontWeight="bold" mt={2}>
              Span:
            </Box>
            <p>The required opening size, e.g., 3.6m (for a window or door).</p>

            <Box fontWeight="bold">Loaded Dimension:</Box>
            <p>The dimension of the load from above, e.g., 2m.</p>

            <Box fontWeight="bold">Loading Type:</Box>
            <p>The type of load coming from above, e.g., Roof Only.</p>

            <Box fontWeight="bold">Roof Weight:</Box>
            <p>Examples: Concrete Tiled Roof → Heavy Roof.</p>

            <Box fontWeight="bold">Wall Weight:</Box>
            <p>Examples: Timber Weatherboard → Light Wall.</p>

            <Flex gap={3} alignItems="center" fontSize="smaller" mt={4}>
              <Box fontWeight="bold">Tip:</Box>
              Click this icon for more details:
              <IconButton size="sm" aria-label="Info" color="green.500">
                <Icon icon="mingcute:question-fill" height={20} />
              </IconButton>
            </Flex>
          </Box>

          
            <Image src="/1.png" w={350} />
            <Code fontSize="sm">fig.1 The Lintel Form</Code>
  
            <Image src="/2.png" w={350} />
            <Code fontSize="sm">fig.2 The Solution Window</Code>
            <CustomButton
              onClick={() => navigate("/calculators/lintel")}
              width="100%"
            >
              <Icon icon="mdi:calculator" height={20} />
              <Box w={2} />
              Make a Lintel Calculation
            </CustomButton>
          </VStack>
        
      </CustomCard>
    </Center>
  );
};

export default HowToUse;
