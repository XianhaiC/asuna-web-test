"use client";

import { Flex } from "@chakra-ui/react";
import { useColorMode } from "@/components/chakra/color-mode";

export default function AsunaLogo({ size, inverted = false }) {
  const { colorMode } = useColorMode();
  return (
    <Flex
      flexDirection="row"
      alignItems="center"
      justifyContent="center"
      fontFamily="'Poppins', sans-serif"
      fontWeight="500"
      userSelect="none"
      fontSize={size ? size : { base: "1.5rem", sm: "1.5rem", md: "2rem" }}
      textAlign="center"
      color={
        colorMode === "dark"
          ? inverted
            ? "black"
            : "white"
          : inverted
          ? "white"
          : "black"
      }>
      asuna
    </Flex>
  );
}
