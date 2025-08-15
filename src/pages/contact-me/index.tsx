import React, { useContext, useEffect } from "react";
import { ActiveRouteContext } from "../../hooks/activeRouteContext";
import { VStack, Box, Link } from "@chakra-ui/react";
import CustomCard from "../../components/CustomCard";
import FadeIn from "../../components/FadeIn";
import Middle from "../../components/Middle";
import { Icon } from "@iconify/react";

import PGCoderLogo from "../../components/PGCoderLogo";
import { darkBorder, lightBorder, primary, secondary } from "../../styles/constants";

interface ContactMeProps {}

const ContactMe: React.FC<ContactMeProps> = () => {
  const { changeActiveRoute } = useContext(ActiveRouteContext);

  useEffect(() => {
    changeActiveRoute("Contact Me");
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Middle>
        <FadeIn>
          <CustomCard padding={4}>
            <VStack gap={5}>
              <Box><PGCoderLogo size="m" /></Box>
              <Box>This web app was made as a demo. Please contact me if you would like anything built.</Box>
              <Box>If any copyright rules have been violated in this demo I can promptly remove this demo.</Box>
              <Link
              isExternal
                href="//www.pgcoder.co.nz"
                border="1px solid"
                borderRadius="4px"
                borderColor={lightBorder}
                _dark={{borderColor: darkBorder, color: secondary}}
                px={2}
                display="flex"
                alignItems="center"
                gap={1}
                color={primary}
                
              >
                <Icon icon="tabler:world-www" height={22}/>
                https://www.pgcoder.co.nz
              </Link>
              
            </VStack>
          </CustomCard>
        </FadeIn>
        
      </Middle>
    </>
  );
};

export default ContactMe;
