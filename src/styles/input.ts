import { inputAnatomy as parts } from "@chakra-ui/anatomy";
import {
  createMultiStyleConfigHelpers,

} from "@chakra-ui/styled-system";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(parts.keys);

const primary = definePartsStyle({
  field: {
    bg: "transparent",
    border: "1px solid",
    borderColor: "blackAlpha.300",
    _focus: {
      ring: "2px",
      ringColor: "orange.400",
      borderColor: "transparent",
      _dark: {
        boxShadow: "-0.5px -0.5px 5px 2px #F6AD55",
        borderColor: "transparent",
      },
    },
    // Let's also provide dark mode alternatives
    _dark: {
      border: "1px solid",
      borderColor: "whiteAlpha.300",
    },
  },
});

export const inputTheme = defineMultiStyleConfig({
  variants: { primary },
});
