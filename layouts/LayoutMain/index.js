"use client";

import { useEffect } from "react";

import { Flex } from "@chakra-ui/react";

import { LayoutMainNavigation } from "@/layouts";
import { useColorModeSwitch, getBackgroundColor } from "@/common/utils";
import { BackgroundColors } from "@/common/constants";

export default function LayoutMain({
  children,
  appSettings,
  onUpdateAppSettings = () => {},
}) {
  useEffect(() => {
    const handleScroll = () => {
      window.scrollTo(0, 0); // always jump back to top
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
  const background = getBackground(appSettings);
  return (
    <Flex
      flexDirection="column"
      flex="1"
      minWidth="0"
      height="100dvh"
      {...background}>
      {children}
    </Flex>
  );
}

function getBackground(appSettings) {
  const colorModeSwitch = useColorModeSwitch();

  if (appSettings.background_color_id) {
    return {
      backgroundColor:
        appSettings.background_color_id === "default"
          ? colorModeSwitch("gray.900", "gray.100")
          : getBackgroundColor(appSettings.background_color_id),
    };
  }

  if (appSettings.background_file) {
    const url = URL.createObjectURL(appSettings.background_file);
    return {
      backgroundImage: `url(${url})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }

  return {};
}
