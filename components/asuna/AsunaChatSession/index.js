"use client";

import { CloseButton, Drawer, Flex, Portal, Text } from "@chakra-ui/react";

import { AsunaIcon, AsunaIconButton } from "@/components/asuna";
import { useColorModeSwitch } from "@/common/utils";
import { MOCK_CHAT_SESSION } from "@/common/mock";

export default function AsunaChatSession() {
  const colorModeSwitch = useColorModeSwitch();

  return (
    <Flex position="fixed" top="1rem" right="1rem" zIndex="3">
      <AsunaChatSessionDrawer>
        <AsunaIconButton
          variant="ghost"
          icon={<AsunaIcon.ChatHistory />}
          _hover={{ backgroundColor: colorModeSwitch("gray.950", "gray.50") }}
        />
      </AsunaChatSessionDrawer>
    </Flex>
  );
}

function AsunaChatSessionDrawer({ children }) {
  const colorModeSwitch = useColorModeSwitch();

  return (
    <Drawer.Root size="lg">
      <Drawer.Trigger asChild>{children}</Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Body>
              <Flex
                flexDirection="column"
                padding={{ base: "1rem", sm: "1rem", md: "2rem" }}
                gap="1rem"
                marginTop="3rem">
                {MOCK_CHAT_SESSION.map((item, i) => (
                  <Flex
                    key={i}
                    flexDirection="column"
                    alignItems={
                      item.actor === "USER" ? "flex-end" : "flex-start"
                    }
                    gap="0.5rem">
                    <Text textStyle="sm" fontWeight="bold">
                      {getActorName(item.actor)}
                    </Text>
                    <Text
                      textStyle="sm"
                      padding="1rem"
                      backgroundColor={colorModeSwitch("gray.800", "gray.200")}
                      borderRadius="sm">
                      {item.text}
                    </Text>
                  </Flex>
                ))}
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
      </Portal>
    </Drawer.Root>
  );
}

function getActorName(actor) {
  switch (actor) {
    case "USER":
      return "You";
    case "ASSISTANT":
      // TODO: this should be the name of the companion, which is dynamic
      return "Asuna";
  }
}
