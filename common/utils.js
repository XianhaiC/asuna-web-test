import { useColorMode } from "@/components/chakra/color-mode";
import { BackgroundColors, Models } from "@/common/constants";

export function useColorModeSwitch() {
  const { colorMode } = useColorMode();
  return (darkValue, lightValue) =>
    colorMode === "dark" ? darkValue : lightValue;
}

export function arrayChunk(array, every) {
  const N = array.length;

  const ret = [];

  let current = [];
  let remaining = 0;

  for (let i = 0; i < N; i++) {
    const el = array[i];

    if (remaining <= 0) {
      remaining = every;
      current = [];
      ret.push(current);
    }

    current.push(el);
    remaining--;
  }

  return ret;
}

export function getBackgroundColor(backgroundColor) {
  return BackgroundColors.find((item) => item.id === backgroundColor).value;
}

export function getModel(modelID) {
  return Models.find((item) => item.model_id === modelID);
}

// TODO: refactor this so that it's fetched systematically
export function getVoiceID(modelID) {
  if (modelID === "asuna") {
    return "en-US_female-00";
  }

  if (modelID === "satoshi") {
    return "en-US_male-00";
  }

  return;
}
