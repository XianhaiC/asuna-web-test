import {
  LuArrowUp,
  LuAudioLines,
  LuBox,
  LuBrain,
  LuCheck,
  LuGlobe,
  LuPanelLeft,
  LuPersonStanding,
  LuMenu,
  LuMessageSquare,
  LuMoon,
  LuSave,
  LuSearch,
  LuSquarePen,
  LuSun,
  LuWallpaper,
  LuUpload,
} from "react-icons/lu";

import { Mars, Venus } from "lucide-react";

const AsunaIcon = {
  ChatHistory: LuMessageSquare,
  CloseSidebar: LuPanelLeft,
  Customize: LuBox,
  DarkMode: LuMoon,
  FileUpload: LuUpload,
  LightMode: LuSun,
  Menu: LuMenu,
  NewChat: LuSquarePen,
  Save: LuSave,
  Search: LuSearch,
  Selected: LuCheck,
  SendMessage: LuArrowUp,

  // customize
  Avatar: LuPersonStanding,
  Background: LuWallpaper,
  Model: LuBrain,
  Voice: LuAudioLines,

  Male: Mars,
  Female: Venus,
};

export default AsunaIcon;
