import { Box } from "@chakra-ui/react";

export default function LayoutContent({ children }) {
  return (
    <Box
      position="fixed"
      width={{ base: "100vw", sm: "100vw", md: "calc(100vw - 260px)" }}
      height="100vh"
      left={{ base: "unset", sm: "unset", md: "260px" }}
      zIndex="2">
      {children}
    </Box>
  );
}
