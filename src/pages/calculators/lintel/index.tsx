import React, { useContext, useEffect, useState } from "react";
import CustomCard from "../../../components/CustomCard";
import {
  InputGroup,
  Box,
  NumberDecrementStepper,
  NumberIncrementStepper,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  Flex,
  Center,
  HStack,
  Select,
  Radio,
  RadioGroup,
  useDisclosure,
  useToast,
  Button,
  Image,
  Code,
  VStack,
} from "@chakra-ui/react";

import { Icon } from "@iconify/react";
import CustomButton from "../../../components/CustomButton";

import SolutionModal from "./components/solution/SolutionModal";
import { roofOnlyTableCase } from "./components/table_case/roofOnlyTableCase";
import { roofAndWallTableCase } from "./components/table_case/roofAndWallTableCase";
import FadeIn from "../../../components/FadeIn";
import { ActiveRouteContext } from "../../../hooks/activeRouteContext";

import { primary, secondary } from "../../../styles/constants";
import { motion } from "framer-motion";

interface LintelProps {}

const Lintel: React.FC<LintelProps> = () => {
  const solutionModal = useDisclosure();
  const [span, setSpan] = useState(0);
  const [loadedDimension, setLoadedDimension] = useState(0);
  const [loadingType, setLoadingType] = useState("");
  const [roofWeight, setRoofWeight] = useState("Light Roof");
  const [wallWeight, setWallWeight] = useState("Light Wall");
  const [solution, setSolution] = useState([<></>]);
  //const [disabled, setDisabled] = useState(false);
  const toast = useToast();
  const { changeActiveRoute } = useContext(ActiveRouteContext);

  const [spanInfo, setSpanInfo] = useState(false);
  const [loadedDimensionInfo, setLoadedDimensionInfo] = useState(false);
  const [loadingTypeInfo, setLoadingTypeInfo] = useState(false);
  const [wallWeightInfo, setWallWeightInfo] = useState(false);
  const [roofWeightInfo, setRoofWeightInfo] = useState(false);

  useEffect(() => {
    changeActiveRoute("Lintel");
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = () => {
    if (span == 0 || loadedDimension == 0 || loadingType == "") {
      toast({
        title: "Error.",
        description: "Please complete the form.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } else setSolution([]);

    switch (loadingType) {
      case "Roof Only":
        roofOnlyTableCase(roofWeight, loadedDimension, span, setSolution);

        solutionModal.onOpen();

        break;
      case "Roof And Wall":
        roofAndWallTableCase(
          wallWeight,
          roofWeight,
          loadedDimension,
          span,
          setSolution
        );
        solutionModal.onOpen();
        break;
    }
  };

  return (
    <>
      <FadeIn>
        <Center pt="calc(100vh*0.05)" pb={100}>
          <CustomCard padding={6} width={{ base: "95%", sm: 350, md: 500 }}>
            <Center fontWeight="bold">
              <Box color={primary} _dark={{ color: secondary }}>
                <Icon icon="mdi:calculator" height={22} />
              </Box>

              <Box pl={2} fontSize={18}>
                Lintel Calculator (SG8)
              </Box>
            </Center>
            <Box h={5} />

            <Flex flexDirection="column" fontSize="sm" gap={1}>
              <Box>
                <Box>
                  <Box fontSize="xs" fontWeight="bold">
                    Span(m)
                  </Box>
                  <Box h={1} />
                  <HStack alignItems="center">
                    <InputGroup>
                      <NumberInput
                        defaultValue={0}
                        min={0}
                        max={4.2}
                        w="100%"
                        variant="primary"
                        step={0.1}
                        precision={2}
                        onChange={(value) => setSpan(parseFloat(value))}
                      >
                        <NumberInputField onFocus={(e) => e.target.select()}/>
                        <NumberInputStepper>
                          <NumberInputStepper>
                            <NumberIncrementStepper
                              children={<Icon icon="mdi:chevron-up" height={18}/>}
                            />
                            <NumberDecrementStepper
                              children={<Icon icon="mdi:chevron-down" height={18}/>}
                            />
                          </NumberInputStepper>
                        </NumberInputStepper>
                      </NumberInput>
                    </InputGroup>
                  </HStack>
                </Box>
                <Flex pt={1} justifyContent="flex-end" fontSize="xs">
                  <Button
                  variant="ghost"
                    onClick={() => setSpanInfo(!spanInfo)}
                    size="xs"
                    rightIcon={
                      <Box color="green.500" _dark={{ color: "green.300" }}>
                        <Icon icon="mingcute:question-fill" height={20} />
                      </Box>
                    }
                  >
                    <Box pt={0.5}>Span</Box>
                  </Button>
                </Flex>
              </Box>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  spanInfo
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{
                  overflow: "hidden",
                  marginBottom: spanInfo ? "20px" : "0px",
                }}
              >
                <Box
                  p={3}
                  bg="gray.100"
                  borderRadius="md"
                  _dark={{ bg: "#323232" }}
                >
                  Span is the distance between two supporting points. In this
                  case the jack studs either side of the opening.
                </Box>
              </motion.div>

              <Box>
                <Box>
                  <Box fontSize="xs" fontWeight="bold">
                    Loaded Dimension(m)
                  </Box>
                  <Box h={1} />
                  <HStack alignItems="center">
                    <InputGroup>
                      <NumberInput
                        defaultValue={0}
                        min={0}
                        max={6}
                        w="100%"
                        precision={2}
                        variant="primary"
                        step={0.1}
                        onChange={(value) =>
                          setLoadedDimension(parseFloat(value))
                        }
                      >
                        <NumberInputField onFocus={(e) => e.target.select()}/>
                        <NumberInputStepper>
                          <NumberInputStepper>
                            <NumberIncrementStepper
                              children={<Icon icon="mdi:chevron-up" height={18}/>}
                            />
                            <NumberDecrementStepper
                              children={<Icon icon="mdi:chevron-down" height={18}/>}
                            />
                          </NumberInputStepper>
                        </NumberInputStepper>
                      </NumberInput>
                    </InputGroup>
                  </HStack>
                </Box>
                <Flex pt={1} justifyContent="flex-end" fontSize="xs">
                  <Button
                  variant="ghost"
                    onClick={() => setLoadedDimensionInfo(!loadedDimensionInfo)}
                    size="xs"
                    rightIcon={
                      <Box color="green.500" _dark={{ color: "green.300" }}>
                        <Icon icon="mingcute:question-fill" height={20} />
                      </Box>
                    }
                  >
                    <Box pt={0.5}>Loaded Dimension</Box>
                  </Button>
                </Flex>
              </Box>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  loadedDimensionInfo
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{
                  overflow: "hidden",
                  marginBottom: loadedDimensionInfo ? "20px" : "0px",
                }}
              >
                <Box
                  p={3}
                  bg="gray.100"
                  borderRadius="md"
                  _dark={{ bg: "#323232" }}
                >
                  <Image src={"/loaded_dimension.png"} />
                </Box>
              </motion.div>

              <Box>
                <Box fontSize="xs" fontWeight="bold">
                  Loading Type
                </Box>
                <Box h={1} />
                <Flex>
                  <Select
                    placeholder="Select option"
                    variant="primary"
                    onChange={(e) => setLoadingType(e.target.value)}
                  >
                    <option value="Roof Only">Roof Only</option>
                    <option value="Roof And Wall">Roof And Wall</option>
                  </Select>
                  
                </Flex>
                <Flex pt={1} justifyContent="flex-end" fontSize="xs">
                  <Button
                  variant="ghost"
                    onClick={() => setLoadingTypeInfo(!loadingTypeInfo)}
                    size="xs"
                    rightIcon={
                      <Box color="green.500" _dark={{ color: "green.300" }}>
                        <Icon icon="mingcute:question-fill" height={20} />
                      </Box>
                    }
                  >
                    <Box pt={0.5}>Loading Type</Box>
                  </Button>
                </Flex>
              </Box>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  loadingTypeInfo
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{
                  overflow: "hidden",
                  marginBottom: loadingTypeInfo ? "20px" : "0px",
                }}
              >
                <Box
                  p={3}
                  bg="gray.100"
                  borderRadius="md"
                  _dark={{ bg: "#323232" }}
                >
                  <VStack>
                    <Image src={"/roof_only.png"} w="75%" />
                    <Code>Roof Only</Code>
                    <Image src={"/roof_and_wall.png"} w="75%" />
                    <Code>Roof And Wall</Code>
                  </VStack>
                </Box>
              </motion.div>

              {loadingType == "RoofOnly" && <></>}

              <Box>
                <Box fontSize="xs" fontWeight="bold">
                  Wall Weight
                </Box>
                <Box h={1} />
                <Box
                  border="1px solid"
                 borderRadius="4px"
                 borderColor="blackAlpha.300"
               _dark={{borderColor: "whiteAlpha.300"}}
                py={2}
                px={{base: 2, sm: 2, md: 4}}
                >
                  <RadioGroup
                    onChange={setWallWeight}
                    value={wallWeight}
                    
                    size="sm"
                  >
                    <Flex justifyContent="space-between">
                      <Radio
                        value="Light Wall"
                        disabled={loadingType == "Roof Only"}
                      >
                        Light Wall
                      </Radio>

                      <Radio
                        value="Medium Wall"
                        disabled={loadingType == "Roof Only"}
                      >
                        Medium Wall
                      </Radio>
                    </Flex>
                  </RadioGroup>
                </Box>
              </Box>

              <Flex pt={1} justifyContent="flex-end" fontSize="xs">
                <Button
                variant="ghost"
                  onClick={() => setWallWeightInfo(!wallWeightInfo)}
                  size="xs"
                  rightIcon={
                    <Box color="green.500" _dark={{ color: "green.300" }}>
                      <Icon icon="mingcute:question-fill" height={20} />
                    </Box>
                  }
                >
                  <Box pt={0.5}>Wall Weight</Box>
                </Button>
              </Flex>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  wallWeightInfo
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{
                  overflow: "hidden",
                  marginBottom: wallWeightInfo ? "20px" : "0px",
                }}
              >
                <Box
                  mt={5}
                  p={3}
                  bg="gray.100"
                  borderRadius="md"
                  _dark={{ bg: "#323232" }}
                >
                  <VStack>
                    <Box fontSize="xs">Wall weight not required if loading type is roof only.</Box>
                    <Box fontSize="xs">Light wall is under 30kg sq/m.</Box>
                    <Box fontSize="xs">Medium wall is over 30kg sq/m.</Box>
                    <Box fontSize="xs">
                      Heavy wall is over 220kg sq/m and is out of scope of
                      NZS3604.
                    </Box>
                  </VStack>
                </Box>
              </motion.div>

              <Box>
                <Box fontSize="xs" fontWeight="bold">
                  Roof Weight
                </Box>
                <Box h={1} />
                <Box
                  border="1px solid"
                  borderRadius="4px"
                  borderColor="blackAlpha.300"
                _dark={{borderColor: "whiteAlpha.300"}}
                py={2}
                px={{base: 2, sm: 2, md: 4}}
                >
                  <RadioGroup
                    onChange={setRoofWeight}
                    value={roofWeight}
                   size="sm"
                  >
                    <Flex justifyContent="space-between" w="100%">
                      <Radio value="Light Roof">
                        Light Roof
                      </Radio>
                      <Box h={5} />
                      <Radio value="Heavy Roof">
                        Heavy Roof
                      </Radio>
                    </Flex>
                  </RadioGroup>
                </Box>
              </Box>

              <Flex pt={1} justifyContent="flex-end" fontSize="xs">
                <Button
                variant="ghost"
                  onClick={() => setRoofWeightInfo(!roofWeightInfo)}
                  size="xs"
                  rightIcon={
                    <Box color="green.500" _dark={{ color: "green.300" }}>
                      <Icon icon="mingcute:question-fill" height={20} />
                    </Box>
                  }
                >
                  <Box pt={0.5}>Roof Weight</Box>
                </Button>
              </Flex>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  roofWeightInfo
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{
                  overflow: "hidden",
                  marginBottom: roofWeightInfo ? "20px" : "0px",
                }}
              >
                <Box
                  mt={5}
                  p={3}
                  bg="gray.100"
                  borderRadius="md"
                  _dark={{ bg: "#323232" }}
                >
                  <VStack>
                    
                    <Box fontSize="xs">Light roof is under 20kg sq/m.</Box>
                    <Box fontSize="xs">Medium roof is over 20kg sq/m.</Box>
                    <Box fontSize="xs">
                      Heavy wall is over 220kg sq/m and is out of scope of
                      NZS3604.
                    </Box>
                  </VStack>
                </Box>
              </motion.div>

              <Box h={10}/>

              <CustomButton onClick={() => handleSubmit()}>
                Calculate
              </CustomButton>
              <Box h={5}/>
            </Flex>
          </CustomCard>
        </Center>
      </FadeIn>

      <SolutionModal
        isOpen={solutionModal.isOpen}
        onClose={solutionModal.onClose}
        index={solution[0]}
        solutionDimensions={solution}
        span={span}
        loadedDimension={loadedDimension}
        loadingType={loadingType}
        roofWeight={roofWeight}
        wallWeight={wallWeight}
      />
    </>
  );
};

export default Lintel;
