import { drawerAnatomy as parts } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/styled-system'
import { darkBG } from './constants'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(parts.keys)

const baseStyle = definePartsStyle({
    dialog: {
        
        _dark: {
          bg: darkBG,
          
        },
      },
})

export const drawerTheme = defineMultiStyleConfig({
  baseStyle,
})