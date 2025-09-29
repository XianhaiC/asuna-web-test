"use client";

import {
  Box,
  CloseButton,
  Drawer,
  Flex,
  Separator,
  Text,
} from "@chakra-ui/react";

import {
  AsunaAvatar,
  AsunaColorModeButton,
  AsunaCustomize,
  AsunaDynamicText,
  AsunaIcon,
  AsunaIconButton,
  AsunaLogo,
  AsunaSettings,
} from "@/components/asuna";
import { useColorModeSwitch } from "@/common/utils";
import { MOCK_CHAT_HISTORY } from "@/common/mock";
import { useAsunaLanguage } from "@/contexts/AsunaLanguage";

export default function LayoutMainNavigation({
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
  const colorModeSwitch = useColorModeSwitch();

  return (
    <>
      <Box
        display={{ base: "none", sm: "none", md: "flex" }}
        flexDirection="column"
        padding="1rem"
        height="100vh"
        width="260px"
        zIndex="99"
        backgroundColor={colorModeSwitch("gray.950", "gray.50")}
        borderRightWidth="1px"
        borderRightStyle="solid"
        borderRightColor={colorModeSwitch("gray.800", "gray.200")}>
        <LayoutMainNavigationInner
          appSettings={appSettings}
          userSettings={userSettings}
          onUpdateAppSettings={onUpdateAppSettings}
          onUpdateUserSettings={onUpdateUserSettings}
          sessions={sessions}
          onUpdateSession={onUpdateSession}
          onNewChat={onNewChat}
        />
      </Box>
      <Box
        position="fixed"
        display={{ base: "flex", sm: "flex", md: "none" }}
        top="1rem"
        left="1rem"
        zIndex="4">
        <LayoutMainNavigationMinimized
          appSettings={appSettings}
          userSettings={userSettings}
          onUpdateAppSettings={onUpdateAppSettings}
          onUpdateUserSettings={onUpdateUserSettings}
          sessions={sessions}
          onUpdateSession={onUpdateSession}
          onNewChat={onNewChat}>
          <AsunaIconButton
            variant="ghost"
            icon={<AsunaIcon.Menu />}
            _hover={{ backgroundColor: colorModeSwitch("gray.950", "gray.50") }}
          />
        </LayoutMainNavigationMinimized>
      </Box>
    </>
  );
}

function LayoutMainNavigationInner({
  // settings
  appSettings,
  userSettings,
  onUpdateAppSettings = () => {},
  onUpdateUserSettings = () => {},
  minimized = false,

  // state
  sessions,
  onUpdateSession = () => {},
  onNewChat = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();
  const { t } = useAsunaLanguage();

  return (
    <>
      {/* header */}
      <Flex
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        marginBottom="1rem"
        marginRight={minimized ? "3rem" : "unset"}>
        <AsunaLogo size="1.5rem" />
        <AsunaColorModeButton />
      </Flex>

      {/* toolbar */}
      <Flex flexDirection="column" gap="0.25rem" marginBottom="2rem">
        <LayoutMainNavigationButton
          icon={<AsunaIcon.NewChat />}
          text={t("new_chat")}
          onClick={onNewChat}
        />
        <AsunaCustomize
          appSettings={appSettings}
          onUpdateAppSettings={onUpdateAppSettings}>
          <LayoutMainNavigationButton
            icon={<AsunaIcon.Customize />}
            text={t("customize")}
          />
        </AsunaCustomize>
      </Flex>

      {/* chat history */}
      {Boolean(sessions && sessions.length) ? (
        <Flex flexDirection="column" gap="0.5rem">
          <Text
            textStyle="sm"
            color={colorModeSwitch("gray.400", "gray.500")}
            paddingLeft="0.5rem">
            {t("chat_history")}
          </Text>
          <Flex
            flexDirection="column"
            gap="0.25rem"
            height="calc(100vh - 240px - 3rem)"
            overflowY="scroll"
            paddingBottom="1rem">
            {sessions.map((session) => (
              <LayoutMainNavigationChatHistoryItem
                key={session.id}
                text={session.session_name}
                onClick={() => onUpdateSession(session.id)}
                animateText={session.animate_text}
              />
            ))}
          </Flex>
        </Flex>
      ) : (
        <Flex flex="1" />
      )}

      <Separator />

      {/* account */}
      <Flex
        flexDirection="row"
        gap="0.5rem"
        justifySelf="flex-end"
        marginTop="1rem">
        <AsunaSettings
          userSettings={userSettings}
          onUpdateUserSettings={onUpdateUserSettings}>
          <LayoutMainNavigationAvatarButton
            account={{
              email: userSettings.email,
              displayName: userSettings.display_name,
              profilePicURL: userSettings.profile_pic_url,
            }}
          />
        </AsunaSettings>
      </Flex>
    </>
  );
}

function LayoutMainNavigationButton({ icon, text, onClick = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  return (
    <Flex
      flexDirection="row"
      width="100%"
      alignItems="center"
      justifyContent="flex-start"
      borderRadius="sm"
      gap="0.5rem"
      padding="0.5rem"
      userSelect="none"
      cursor="pointer"
      _hover={{
        backgroundColor: colorModeSwitch("gray.800", "gray.200"),
      }}
      onClick={onClick}>
      {icon}
      <Text textStyle="sm">{text}</Text>
    </Flex>
  );
}

function LayoutMainNavigationAvatarButton({ account, onClick = () => {} }) {
  const colorModeSwitch = useColorModeSwitch();
  return (
    <Flex
      flexDirection="row"
      width="100%"
      alignItems="center"
      justifyContent="flex-start"
      borderRadius="sm"
      gap="0.5rem"
      padding="0.5rem"
      userSelect="none"
      cursor="pointer"
      _hover={{
        backgroundColor: colorModeSwitch("gray.800", "gray.200"),
      }}
      onClick={onClick}>
      <AsunaAvatar url={account.profilePicURL} fallback={account.displayName} />
      <Flex flexDirection="column">
        <Text textStyle="sm" fontWeight="medium">
          {account.displayName}
        </Text>
        <Text textStyle="xs" color={colorModeSwitch("gray.400", "gray.500")}>
          {account.email}
        </Text>
      </Flex>
    </Flex>
  );
}

function LayoutMainNavigationChatHistoryItem({
  text,
  animateText = false,
  onClick = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();
  return (
    <Flex
      flexDirection="row"
      width="100%"
      alignItems="center"
      justifyContent="flex-start"
      borderRadius="sm"
      gap="0.5rem"
      padding="0.5rem"
      userSelect="none"
      cursor="pointer"
      _hover={{
        backgroundColor: colorModeSwitch("gray.800", "gray.200"),
      }}
      onClick={onClick}>
      <Text
        textStyle="sm"
        whiteSpace="nowrap"
        textOverflow="ellipsis"
        overflow="hidden">
        {animateText ? <AsunaDynamicText text={text} /> : text}
      </Text>
    </Flex>
  );
}

function LayoutMainNavigationMinimized({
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
  const colorModeSwitch = useColorModeSwitch();

  return (
    <Drawer.Root size="lg" placement="top">
      <Drawer.Trigger asChild>{children}</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Body>
            <Flex
              flexDirection="column"
              padding="1rem"
              height="100vh"
              backgroundColor={colorModeSwitch("gray.950", "gray.50")}>
              <LayoutMainNavigationInner
                minimized
                appSettings={appSettings}
                userSettings={userSettings}
                onUpdateAppSettings={onUpdateAppSettings}
                onUpdateUserSettings={onUpdateUserSettings}
                sessions={sessions}
                onUpdateSession={onUpdateSession}
                onNewChat={onNewChat}
              />
            </Flex>
          </Drawer.Body>
          <Drawer.CloseTrigger asChild>
            <CloseButton
              size="sm"
              variant="outline"
              marginRight="0.5rem"
              marginTop="0.25rem"
              backgroundColor={colorModeSwitch(
                "rgba(0, 0, 0, 0.25)",
                "rgba(255, 255, 255, 0.25)"
              )}
              backdropFilter="blur(10px)"
            />
          </Drawer.CloseTrigger>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
}
