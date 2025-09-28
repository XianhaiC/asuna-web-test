"use client";

import { Flex, Image } from "@chakra-ui/react";

import { useColorModeSwitch } from "@/common/utils";

export default function AsunaFileUploadPreview({ file, url }) {
  const colorModeSwitch = useColorModeSwitch();

  if (!file && url) {
    return (
      <Flex
        width="80px"
        height="80px"
        backgroundColor={colorModeSwitch("gray.950", "gray.50")}
        borderRadius="sm"
        alignItems="center"
        justifyContent="center">
        <Image src={url} maxWidth="100%" maxHeight="100%" />
      </Flex>
    );
  }

  if (!file && !url) {
    return (
      <Flex
        width="80px"
        height="80px"
        background={colorModeSwitch(
          "repeating-linear-gradient(45deg, #111111, #111111 8px, #000 8px, #000 16px)",
          "repeating-linear-gradient(45deg, #fafafa, #fafafa 8px, #fff 8px, #fff 16px)"
        )}
        borderRadius="sm"
        alignItems="center"
        justifyContent="center"
      />
    );
  }

  return (
    <Flex
      width="80px"
      height="80px"
      backgroundColor={colorModeSwitch("gray.950", "gray.50")}
      borderRadius="sm"
      alignItems="center"
      justifyContent="center">
      <Image src={URL.createObjectURL(file)} maxWidth="100%" maxHeight="100%" />
    </Flex>
  );
}
