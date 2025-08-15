import { Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";



const useInputError = ( target: any) => {
  const [error, setError] = useState(false);
  const handleError = () => {
    if (target == "") {
      setError(true);
    } else setError(false);
  };
  const errorMessage = <>{error ? <Box>error</Box> : null}</>;
  useEffect (() => {
    handleError();
  },[target])
  return errorMessage;
};

export default useInputError;
