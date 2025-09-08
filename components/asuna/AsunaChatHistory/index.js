"use client";

import { useState } from "react";

import { Box, Flex, Spinner } from "@chakra-ui/react";

import { LayoutContent } from "@/layouts";
import { AsunaIcon, AsunaIconButton } from "@/components/asuna";

export default function AsunaChatHistory() {
  return (
    <LayoutContent>
      <Flex position="absolute" top="1rem" right="1rem">
        <AsunaIconButton variant="ghost" icon={<AsunaIcon.ChatHistory />} />
      </Flex>
    </LayoutContent>
  );
}
