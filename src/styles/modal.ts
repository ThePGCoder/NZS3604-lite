import { modalAnatomy as parts } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/styled-system'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(parts.keys)

const baseStyle = definePartsStyle({
  
  dialog: {
    borderRadius: 'md',
    bg: "#ffffff",
    _dark: {bg: "#323232"}
  },
})

export const modalTheme = defineMultiStyleConfig({
  baseStyle,
})