import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,

  Box,
  IconButton,
  SimpleGrid,
  useColorModeValue,
} from "@chakra-ui/react";
import React from "react";
import { Icon } from "@iconify/react";
import { primary, secondary } from "../../../styles/constants";
import CustomButton from "../../../components/CustomButton";
import { useNavigate } from "react-router-dom";

interface PickACalculationModalProps {
  isOpen: boolean;

  onClose: () => void;
}

const PickACalculationModal: React.FC<PickACalculationModalProps> = ({
  isOpen,

  onClose,
}) => {
  const navigate = useNavigate();
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader fontFamily="Open Sans">Make A Calculation</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <SimpleGrid columns={3} columnGap={5} rowGap={1}>
              <IconButton
                color={useColorModeValue(primary, secondary)}
                aria-label={""}
                size="lg"
                onClick={() => {
                  navigate("/calculators/lintel");
                  onClose();
                }}
                icon={<Icon icon="tabler:box-align-left-filled" height={40} />}
              ></IconButton>
              <IconButton
                color={useColorModeValue(primary, secondary)}
                aria-label={""}
                size="lg"
                onClick={() => {
                  navigate("/calculators/rafter");
                  onClose();
                }}
                icon={<Icon icon="tabler:box-align-top-filled" height={40} />}
              ></IconButton>
              <IconButton
                color={useColorModeValue(primary, secondary)}
                aria-label={""}
                size="lg"
                onClick={() => {
                  navigate("/calculators/joist");
                  onClose();
                }}
                icon={
                  <Icon icon="tabler:box-align-bottom-filled" height={40} />
                }
              ></IconButton>
              <Box height="80px" textAlign="center">
                Lintel
              </Box>
              <Box height="80px" textAlign="center">
                Rafter
              </Box>
              <Box height="80px" textAlign="center">
                Joist
              </Box>
            </SimpleGrid>
          </ModalBody>

          <ModalFooter>
            <CustomButton onClick={onClose}>Close</CustomButton>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default PickACalculationModal;
