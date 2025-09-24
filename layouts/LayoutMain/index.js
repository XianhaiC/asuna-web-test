"use client";

import { Flex } from "@chakra-ui/react";

import { LayoutMainNavigation } from "@/layouts";
import { useColorModeSwitch, getBackgroundColor } from "@/common/utils";

export default function LayoutMain({
  children,
  // settings
  appSettings,
  userSettings,
  onUpdateAppSettings = () => {},
  onUpdateUserSettings = () => {},
  // state
  sessions,
  onUpdateSession = () => {},
  onNewChat = () => {},
}) {
  return (
    <Flex flexDirection="row" minHeight="100vh" minWidth="0">
      <LayoutMainNavigation
        appSettings={appSettings}
        userSettings={userSettings}
        onUpdateAppSettings={onUpdateAppSettings}
        onUpdateUserSettings={onUpdateUserSettings}
        sessions={sessions}
        onUpdateSession={onUpdateSession}
        onNewChat={onNewChat}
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
