import {
  Tabs,
  Flex,
  Box,
  IconButton,
  TabList,
  Tab,
  useColorModeValue,
  TabPanels,
  TabPanel,
} from "@chakra-ui/react";
import React, { ReactNode, useEffect, useRef, useState } from "react";
import { darkBorder, lightBorder, primary, secondary } from "../styles/constants";
import { Icon } from "@iconify/react";

interface TabProps {
  title: string;
  icon?: any;
}

interface CustomTabsProps {
  tabs: TabProps[];
  customTabPanels: ReactNode[];
  defaultIndex?: number;
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabs,
  customTabPanels,
  defaultIndex,
}) => {
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScrollUp = () => {
    setScrollPosition(0);
    containerRef.current.scrollLeft = 0;
  };

  const handleScrollDown = () => {
    setScrollPosition(500);
    containerRef.current.scrollLeft = 500;
  };

  const containerRef = useRef<any>();
  useEffect(() => {
    if (defaultIndex != null) {
      setScrollPosition(defaultIndex * 125);
      containerRef.current.scrollLeft = defaultIndex * 125;
    }
  }, []);
  return (
    <Tabs isFitted size="sm" defaultIndex={defaultIndex} isLazy>
      <Flex alignItems="center">
        <Box
          display={{
            base: "none",
            sm: "flex",
            md: "flex",
            lg: "flex",
            xl: "none",
          }}
        >
          {scrollPosition != 0 && (
            <IconButton
              aria-label=""
              icon={<Icon icon="mdi:menu-left" height={20} />}
              size="sm"
              variant="ghost"
              onClick={() => handleScrollUp()}
            >
              Scroll Left
            </IconButton>
          )}
        </Box>
        <Box display={{ base: "flex", sm: "none" }}>
          <IconButton
            aria-label=""
            icon={<Icon icon="mdi:menu-left" height={20} />}
            size="sm"
            variant="ghost"
            onClick={() => handleScrollUp()}
          >
            Scroll Left
          </IconButton>
        </Box>
        <TabList
          overflow={{ base: "scroll", sm: "hidden", md: "hidden" }}
          ref={containerRef}
          borderBottom="none"
          w="100%"
          style={{
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
          }}
          overflowY="hidden"
        >
          {tabs.map((item, index) => (
            <Tab
              key={index}
              _selected={{
                border: "1px solid",
                borderRadius: 4,
                marginY: 1,
                bg: "gray.100",
                borderColor: useColorModeValue(lightBorder, darkBorder),
              }}
              _dark={{
                _selected: {
                  bg: "gray.600",
                },
              }}
              mx={2}
            >
              {item.title}
              <Box w={2} />
              <Box color={primary} _dark={{ color: secondary }}>
                {item.icon}
              </Box>
            </Tab>
          ))}
        </TabList>

        <Box
          display={{
            base: "none",
            sm: "flex",
            md: "flex",
            lg: "flex",
            xl: "none",
          }}
        >
          {scrollPosition != 300 && (
            <IconButton
              size="sm"
              variant="ghost"
              aria-label=""
              icon={<Icon icon="mdi:menu-right" height={20} />}
              onClick={() => handleScrollDown()}
            >
              Scroll Right
            </IconButton>
          )}
        </Box>
        <Box display={{ base: "flex", sm: "none" }}>
          <IconButton
            size="sm"
            variant="ghost"
            aria-label=""
            icon={<Icon icon="mdi:menu-right" height={20} />}
            onClick={() => handleScrollDown()}
          >
            Scroll Right
          </IconButton>
        </Box>
      </Flex>

      <TabPanels position="absolute">
        {customTabPanels.map((item, index) => (
          <TabPanel fontSize="sm" key={index} mx={-6} mt={4}>
            {item}
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  );
};

export default CustomTabs;
