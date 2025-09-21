import {
  LuArrowUp,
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
  LuSquarePen,
  LuSun,
  LuWallpaper,
} from "react-icons/lu";

import { Mars, Venus } from "lucide-react";

const AsunaIcon = {
  ChatHistory: LuMessageSquare,
  CloseSidebar: LuPanelLeft,
  Customize: LuBox,
  DarkMode: LuMoon,
  LightMode: LuSun,
  Menu: LuMenu,
  NewChat: LuSquarePen,
  Save: LuSave,
  Selected: LuCheck,
  SendMessage: LuArrowUp,

  // customize
  Avatar: LuPersonStanding,
  Background: LuWallpaper,
  Language: LuGlobe,
  Model: LuBrain,

  Male: Mars,
  Female: Venus,
};

export default AsunaIcon;
