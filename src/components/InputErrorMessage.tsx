import { Collapse, Flex, Box } from "@chakra-ui/react";
import React from "react";
import { Icon } from "@iconify/react";

interface InputErrorMessageProps {
  error: any;
  errorTitle?: string;
  errorMessage?: string;
}

const InputErrorMessage: React.FC<InputErrorMessageProps> = ({
  error,
  errorTitle,
  errorMessage,
}) => {
  return (
    <>
      <Collapse in={error}>
        <Flex
          color="red.500"
          _dark={{ color: "red.300" }}
          fontSize="xs"
          alignItems="center"
        >
          <Icon icon="mdi:error" height={20} />
          {errorTitle &&<Box pl={2}> No {errorTitle} selected.</Box>}
          {errorMessage && <Box pl={2}>{errorMessage}</Box>}
        </Flex>
      </Collapse>
    </>
  );
};

export default InputErrorMessage;
