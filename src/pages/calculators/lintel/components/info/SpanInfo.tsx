import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
 
} from "@chakra-ui/react";
import React from "react";
import CustomButton from "../../../../../components/CustomButton";

interface SpanInfoProps {
  isOpen: boolean;
  onClose: () => void;
}

const SpanInfo: React.FC<SpanInfoProps> = ({ isOpen, onClose }) => {
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent minW={{ md: 500, lg: 700 }}>
          <ModalHeader>Span</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            Span is the distance between two supporting points. In this case the
            jack studs either side of the opening.
          </ModalBody>

          <ModalFooter>
            <CustomButton onClick={onClose}>
              Close
            </CustomButton>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default SpanInfo;
