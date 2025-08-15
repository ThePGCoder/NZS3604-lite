import { extendTheme, StyleFunctionProps } from "@chakra-ui/react";
import { inputTheme } from "./input";
import { numberInputTheme } from "./numberInput";
import { selectTheme } from "./selectTheme";
import { mode } from "@chakra-ui/theme-tools";
import { modalTheme } from "./modal";


export const theme = extendTheme({
  fonts: {
    heading: "Inter Variable",
    body: "Inter Variable",
  },
  components: {
    NumberInput: numberInputTheme, Input: inputTheme, Select: selectTheme, Modal: modalTheme
  },
  styles: {
    global: (props: StyleFunctionProps) => ({
      body: {
        bg: mode("white", "gray.800")(props),
      },
    }),
  },

});
