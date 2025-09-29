"use client";

import { useState } from "react";

import { CloseButton, Drawer, Flex, Text } from "@chakra-ui/react";

import { AsunaIcon, AsunaIconButton } from "@/components/asuna";
import { useColorModeSwitch } from "@/common/utils";
import { MOCK_CHAT_SESSION } from "@/common/mock";
import { useAsunaLanguage } from "@/contexts/AsunaLanguage";

export default function AsunaChatSession({ sessionHistory }) {
  const colorModeSwitch = useColorModeSwitch();

  const [open, setOpen] = useState(false);

  return (
    <Flex
      position="fixed"
      top="1rem"
      right="1rem"
      zIndex={
        // TODO: find cleaner solution, this fixes a weird z-index bug
        open ? "4" : "3"
      }>
      <AsunaChatSessionDrawer
        open={open}
        setOpen={setOpen}
        sessionHistory={sessionHistory}>
        <AsunaIconButton
          variant="ghost"
          icon={<AsunaIcon.ChatHistory />}
          _hover={{ backgroundColor: colorModeSwitch("gray.950", "gray.50") }}
          onClick={() => setOpen(true)}
        />
      </AsunaChatSessionDrawer>
    </Flex>
  );
}

function AsunaChatSessionDrawer({
  children,
  open,
  setOpen = () => {},
  sessionHistory = [],
}) {
  const colorModeSwitch = useColorModeSwitch();

  return (
    <Drawer.Root size="lg" open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Drawer.Trigger asChild>{children}</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Body>
            <Flex
              flexDirection="column"
              padding={{ base: "1rem", sm: "1rem", md: "2rem" }}
              gap="1rem"
              marginTop="3rem">
              {sessionHistory.map((item, i) => (
                <Flex
                  key={i}
                  flexDirection="column"
                  alignItems={item.actor === "USER" ? "flex-end" : "flex-start"}
                  gap="0.5rem">
                  <Text textStyle="sm" fontWeight="bold">
                    {getActorName(item.actor)}
                  </Text>
                  <Text
                    textStyle="sm"
                    padding="1rem"
                    backgroundColor={colorModeSwitch("gray.800", "gray.200")}
                    borderRadius="sm">
                    {item.content}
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
    </Drawer.Root>
  );
}

function getActorName(actor, avatarID) {
  const { t } = useAsunaLanguage();

  switch (actor) {
    case "USER":
      return t("you");
    case "ASSISTANT":
      // TODO: this should be the name of the companion, which is dynamic
      return t("avatar_asuna");
  }
}
