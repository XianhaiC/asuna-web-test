"use client";

import { Flex } from "@chakra-ui/react";

import { LayoutMainNavigation } from "@/layouts";
import { useColorModeSwitch } from "@/common/utils";

export default function LayoutMain({
  children,
  appSettings,
  onUpdateAppSettings = () => {},
}) {
  return (
    <Flex flexDirection="row" minHeight="100vh" minWidth="0">
      <LayoutMainNavigation
        appSettings={appSettings}
        onUpdateAppSettings={onUpdateAppSettings}
      />
      <LayoutMainContent>{children}</LayoutMainContent>
    </Flex>
  );
}

function LayoutMainContent({ children }) {
  const colorModeSwitch = useColorModeSwitch();
  return (
    <Flex
      flexDirection="column"
      flex="1"
      minWidth="0"
      height="100dvh"
      backgroundColor={colorModeSwitch("gray.900", "gray.100")}>
      {children}
    </Flex>
  );
}
