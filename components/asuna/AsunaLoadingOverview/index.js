import { Box, Flex, Spinner } from "@chakra-ui/react";

export default function AsunaLoadingOverview() {
  return (
    <Box
      position="fixed"
      width={{ base: "100dvw", sm: "100dvw", md: "calc(100dvw - 260px)" }}
      height="100dvh"
      left={{ base: "unset", sm: "unset", md: "260px" }}
      backgroundColor="rgb(0, 0, 0, 0.5)"
      zIndex="999">
      <Flex
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)">
        <Spinner />
      </Flex>
    </Box>
  );
}
