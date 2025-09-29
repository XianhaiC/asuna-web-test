import {
  LuArrowUp,
  LuAudioLines,
  LuBox,
  LuBrain,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuCircleUserRound,
  LuCreditCard,
  LuGlobe,
  LuMail,
  LuPanelLeft,
  LuPersonStanding,
  LuPause,
  LuPlay,
  LuMenu,
  LuMessageSquare,
  LuMoon,
  LuSave,
  LuSearch,
  LuSquare,
  LuSquarePen,
  LuSun,
  LuWallpaper,
  LuUpload,
} from "react-icons/lu";

import { Mars, Venus } from "lucide-react";

const AsunaIcon = {
  Back: LuChevronLeft,
  ChatHistory: LuMessageSquare,
  CloseSidebar: LuPanelLeft,
  Customize: LuBox,
  DarkMode: LuMoon,
  Email: LuMail,
  FileUpload: LuUpload,
  LightMode: LuSun,
  Menu: LuMenu,
  Next: LuChevronRight,
  NewChat: LuSquarePen,
  Pause: LuPause,
  Play: LuPlay,
  Save: LuSave,
  Search: LuSearch,
  Selected: LuCheck,
  SendMessage: LuArrowUp,
  Stop: LuSquare,

  Male: Mars,
  Female: Venus,

  // customize
  Avatar: LuPersonStanding,
  Background: LuWallpaper,
  Language: LuGlobe,
  Model: LuBrain,
  Voice: LuAudioLines,

  // settings
  BasicInfo: LuCircleUserRound,
  Subscription: LuCreditCard,
};

export default AsunaIcon;
