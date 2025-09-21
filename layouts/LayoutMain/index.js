"use client";

import { Flex } from "@chakra-ui/react";

import { LayoutMainNavigation } from "@/layouts";
import { useColorModeSwitch, getBackgroundColor } from "@/common/utils";
import { BackgroundColors } from "@/common/constants";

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
      <LayoutMainContent appSettings={appSettings}>
        {children}
      </LayoutMainContent>
    </Flex>
  );
}

function LayoutMainContent({ children, appSettings }) {
  const colorModeSwitch = useColorModeSwitch();
  return (
    <Flex
      flexDirection="column"
      flex="1"
      minWidth="0"
      height="100dvh"
      backgroundColor={
        appSettings.background_color_id === "default"
          ? colorModeSwitch("gray.900", "gray.100")
          : getBackgroundColor(appSettings.background_color_id)
      }>
      {children}
    </Flex>
  );
}
