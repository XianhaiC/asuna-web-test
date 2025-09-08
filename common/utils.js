import { useColorMode } from "@/components/chakra/color-mode";

export function useColorModeSwitch() {
  const { colorMode } = useColorMode();
  return (darkValue, lightValue) =>
    colorMode === "dark" ? darkValue : lightValue;
}
