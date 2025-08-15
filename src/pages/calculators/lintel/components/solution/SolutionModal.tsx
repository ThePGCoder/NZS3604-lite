import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  Flex,
  Box,
  Collapse,
} from "@chakra-ui/react";
import React, { useState } from "react";
import CustomButton from "../../../../../components/CustomButton";
import { Icon } from "@iconify/react";

interface SolutionModalProps {
  isOpen: boolean;
  onClose: () => void;

  solutionDimensions: any;
  span: number;
  loadedDimension: number;
  loadingType: string;
  roofWeight: string;
  wallWeight: string;
  index: any;
}

const SolutionModal: React.FC<SolutionModalProps> = ({
  isOpen,
  onClose,
  span,
  loadedDimension,
  loadingType,
  roofWeight,
  wallWeight,
  index,
}) => {
  const [viewMore, setViewMore] = useState(false);
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent minW={{ sm: "85%", md: 500, lg: 700 }}>
          <ModalHeader>Lintel Solution</ModalHeader>
          <ModalCloseButton />

          <ModalBody fontSize="sm">
            <Flex flexDirection="column" gap={3}>
              <Flex gap={2}>
                <Box fontWeight="bold">Span:</Box> {span}m
              </Flex>
              <Flex gap={2}>
                <Box fontWeight="bold">Loaded Dimension:</Box> {loadedDimension}
                m
              </Flex>
              <Flex gap={2}>
                <Box fontWeight="bold">Loading Type:</Box> {loadingType}
              </Flex>
              <Flex gap={2}>
                <Box fontWeight="bold">Roof Weight:</Box> {roofWeight}
              </Flex>
              <Flex gap={2}>
                <Box fontWeight="bold">Wall Weight:</Box> {wallWeight}
              </Flex>
              <Box>
                <Box fontWeight="bold">Minimum Requirement:</Box>
                <Box>{index}</Box>
              </Box>

              <Box fontSize="xs">
                Note: Members 70mm and 90mm thick may be substituted with
                built-up members sized and nails in accordance with{" "}
                <Button size="xs" onClick={() => setViewMore(!viewMore)}>
                  2.4.4.7
                </Button>
              </Box>

              <Collapse in={viewMore} startingHeight={0.5}>
                <Box>
                  <Flex fontWeight={"bold"} justifyContent="space-between">
                    2.4.4.7
                    <Button
                      size="xs"
                      onClick={() => setViewMore(!viewMore)}
                      leftIcon={<Icon icon="mdi:minus" height={15} />}
                    >
                      Hide
                    </Button>
                  </Flex>
                  <Box>
                    Members in this Standard, except for jack studs, bottom
                    plates and top plates, may be substituted with built-up
                    members comprising up to six framing members nailed
                    together, provided the following conditions are satisfied:
                  </Box>
                </Box>
              </Collapse>
            </Flex>
          </ModalBody>

          <ModalFooter>
            <CustomButton onClick={onClose}>Close</CustomButton>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default SolutionModal;
