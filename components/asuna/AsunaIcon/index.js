import {
  LuArrowUp,
  LuAudioLines,
  LuBox,
  LuBrain,
  LuCheck,
  LuCircleUserRound,
  LuCreditCard,
  LuMail,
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
  Email: LuMail,
  FileUpload: LuUpload,
  LightMode: LuSun,
  Menu: LuMenu,
  NewChat: LuSquarePen,
  Save: LuSave,
  Search: LuSearch,
  Selected: LuCheck,
  SendMessage: LuArrowUp,

  Male: Mars,
  Female: Venus,

  // customize
  Avatar: LuPersonStanding,
  Background: LuWallpaper,
  Model: LuBrain,
  Voice: LuAudioLines,

  // settings
  BasicInfo: LuCircleUserRound,
  Subscription: LuCreditCard,
};

export default AsunaIcon;
