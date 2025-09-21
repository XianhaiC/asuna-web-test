"use client";

import { useState } from "react";
import { Box, Flex, Separator, Text } from "@chakra-ui/react";

import {
  AsunaAvatar,
  AsunaColorModeButton,
  AsunaCustomize,
  AsunaIcon,
  AsunaIconButton,
  AsunaLogo,
} from "@/components/asuna";
import { useColorModeSwitch } from "@/common/utils";
import { MOCK_ACCOUNT, MOCK_CHAT_HISTORY } from "@/common/mock";

export default function LayoutMainNavigation({
  appSettings,
  onUpdateAppSettings = () => {},
}) {
  const colorModeSwitch = useColorModeSwitch();

  const [chatHistory, setChatHistory] = useState(MOCK_CHAT_HISTORY);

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
        {/* header */}
        <Flex
          flexDirection="row"
          gap="1rem"
          alignItems="center"
          justifyContent="space-between"
          marginBottom="1rem">
          <AsunaLogo size="1.5rem" />
          <AsunaColorModeButton />
        </Flex>

        {/* toolbar */}
        <Flex flexDirection="column" gap="0.25rem" marginBottom="2rem">
          <LayoutMainNavigationButton
            icon={<AsunaIcon.NewChat />}
            text="New chat"
          />
          <AsunaCustomize
            appSettings={appSettings}
            onUpdateAppSettings={onUpdateAppSettings}>
            <LayoutMainNavigationButton
              icon={<AsunaIcon.Customize />}
              text="Customize"
            />
          </AsunaCustomize>
        </Flex>

        {/* chat history */}
        {Boolean(chatHistory && chatHistory.length) ? (
          <Flex flexDirection="column" gap="0.5rem">
            <Text
              textStyle="sm"
              color={colorModeSwitch("gray.400", "gray.500")}
              paddingLeft="0.5rem">
              Chat history
            </Text>
            <Flex
              flexDirection="column"
              gap="0.25rem"
              height="calc(100vh - 240px - 3rem)"
              overflowY="scroll"
              paddingBottom="1rem">
              {chatHistory.map((item) => (
                <LayoutMainNavigationChatHistoryItem
                  key={item.id}
                  text={item.text}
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
          <LayoutMainNavigationAvatarButton account={MOCK_ACCOUNT} />
        </Flex>
      </Box>
      <Box
        position="fixed"
        display={{ base: "flex", sm: "flex", md: "none" }}
        top="1rem"
        left="1rem"
        zIndex="99">
        <AsunaIconButton
          variant="ghost"
          icon={<AsunaIcon.Menu />}
          _hover={{ backgroundColor: colorModeSwitch("gray.950", "gray.50") }}
        />
      </Box>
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
      <AsunaAvatar url={account.profilePicUrl} fallback={account.fullName} />
      <Flex flexDirection="column">
        <Text textStyle="sm" fontWeight="medium">
          {account.fullName}
        </Text>
        <Text textStyle="xs" color={colorModeSwitch("gray.400", "gray.500")}>
          {account.email}
        </Text>
      </Flex>
    </Flex>
  );
}

function LayoutMainNavigationChatHistoryItem({ text, onClick = () => {} }) {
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
        {text}
      </Text>
    </Flex>
  );
}
