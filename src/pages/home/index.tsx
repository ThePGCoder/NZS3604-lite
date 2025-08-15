import React, { useContext, useEffect } from "react";
import Logo from "../../components/Logo";
import { Box, useDisclosure, VStack, Center, Heading } from "@chakra-ui/react";
import CustomButton from "../../components/CustomButton";
import { Icon } from "@iconify/react";
import AddListingModal from "./components/PickACalculation";
import CustomCard from "../../components/CustomCard";
import { useNavigate } from "react-router-dom";
import FadeIn from "../../components/FadeIn";
import { ActiveRouteContext } from "../../hooks/activeRouteContext";

interface HomeProps {}

const Home: React.FC<HomeProps> = () => {
  const navigate = useNavigate();
  const modal = useDisclosure();
  const { changeActiveRoute } = useContext(ActiveRouteContext);

  useEffect(() => {
    changeActiveRoute("Home");
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <FadeIn>
        <Center
          pt={{
            base: "calc(0.03*100vh)",
            sm: "calc(0.15*100vh)",
            md: "calc(0.15*100vh)",
          }}
          pb={100}
        >
          <CustomCard padding={6} width={900}>
            <VStack gap={10}>
              <VStack>
                <Logo fontSize1={24} fontSize2={13} imageHeight={"67px"} />

                <Box
                  border="1px solid"
                  borderRadius="4px"
                  px={2}
                  fontWeight={600}
                  borderColor="blackAlpha.200"
                  _dark={{
                    bg: "#323232",
                    borderColor: "whiteAlpha.200",
                  }}
                  fontSize="sm"
                >
                  NZS3604: Timber Framed Buildings
                </Box>
              </VStack>

              <Center>
                <Heading
                  size="sm"
                  borderTop="1px"
                  borderBottom="1px"
                  color="red.500"
                  _dark={{ color: "red.300" }}
                >
                  <Box>DEMO ONLY VERSION</Box>
                </Heading>
              </Center>

              <Box fontSize={"sm"} textAlign="center">
                <Box>
                  Welcome to the interactive NZS3604 tool—designed to streamline
                  calculations and eliminate the need for cumbersome PDF table
                  references. This demo serves as a lintel calculator,
                  efficiently combining Table 8.9 and 8.10 into a single,
                  intuitive form.
                </Box>
                <Box pt={4}>
                  Upon submission, it provides a tailored solution, making it an
                  invaluable resource for architects, engineers, and builders
                  seeking quick and accurate results in structural design.
                </Box>
              </Box>

              <VStack gap={5}>
                <CustomButton
                  onClick={() => navigate("/how-to-use")}
                  width="300px"
                >
                  <Icon icon="ri:question-fill" height={20} />
                  <Box w={2} />
                  How to Use
                </CustomButton>

                <CustomButton
                  onClick={() => navigate("/calculators/lintel")}
                  width="300px"
                >
                  <Icon icon="mdi:calculator" height={20} />
                  <Box w={2} />
                  Make a Lintel Calculation
                </CustomButton>
              </VStack>
            </VStack>
          </CustomCard>
        </Center>
      </FadeIn>
      <Box></Box>

      <AddListingModal isOpen={modal.isOpen} onClose={modal.onClose} />
    </>
  );
};

export default Home;
