"use client";

import { Flex } from "@chakra-ui/react";

import { LayoutContent } from "@/layouts";
import { AsunaIcon, AsunaIconButton } from "@/components/asuna";
import { useColorModeSwitch } from "@/common/utils";

export default function AsunaChatHistory() {
  const colorModeSwitch = useColorModeSwitch();

  return (
    <Flex position="fixed" top="1rem" right="1rem" zIndex="3">
      <AsunaIconButton
        variant="ghost"
        icon={<AsunaIcon.ChatHistory />}
        _hover={{ backgroundColor: colorModeSwitch("gray.950", "gray.50") }}
      />
    </Flex>
  );
}
