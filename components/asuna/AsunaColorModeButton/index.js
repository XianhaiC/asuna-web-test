"use client";

import { useColorMode } from "@/components/chakra/color-mode";

import { AsunaIcon, AsunaIconButton } from "@/components/asuna";

export default function AsunaColorModeButton() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <AsunaIconButton
      variant="ghost"
      icon={
        colorMode === "dark" ? <AsunaIcon.DarkMode /> : <AsunaIcon.LightMode />
      }
      onClick={toggleColorMode}
    />
  );
}
