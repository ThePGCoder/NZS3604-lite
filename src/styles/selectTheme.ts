import { selectAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(selectAnatomy.keys)

const primary = definePartsStyle({
  // define the part you're going to style
  field: {
    bg: "transparent",
    border: "1px solid",
    borderColor: "blackAlpha.300",
    borderRadius: "4px",
    _focus: {
      ring: "2px",
      ringColor: "#007da6",
      borderColor: "transparent",
      _dark: {
        ring: "2px",
        ringColor: "#45bfd3",
        borderColor: "transparent",
      },
    },
    // Let's also provide dark mode alternatives
    _dark: {
      border: "1px solid",
      borderColor: "whiteAlpha.300",
    },
  },
})

export const selectTheme = defineMultiStyleConfig({
  variants: { primary },
})