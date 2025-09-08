import { v4 as uuidv4 } from "uuid";

export const MOCK_ACCOUNT = {
  fullName: "Eric Liu",
  email: "eric@asuna.ai",
  profilePicUrl: "/mock/avatar.jpg",
};

const MOCK_CHAT_HISTORY_TITLES = [
  "CSS margin bug",
  "Dining rewards cards",
  "Startup name ideas",
  "Kid-friendly physics",
  "Cats and cucumbers",
  "Tesla vs Toyota",
  "D&D quest plot",
  "Next.js cookie issue",
  "Japan travel tips",
  "Pineapple on pizza",
  "Python dice roller",
  "Costco growth plans",
  "Why sunsets red",
  "React dashboard charts",
  "Declining invite nicely",
  "Argentina–US ties",
  "Central Guangzhou spot",
  "Singapore tax move",
  "Blockchain basics",
  "SEA arms deals",
  "Coloring inline SVG",
  "IBKR global access",
  "Email regex check",
  "Spooky short story",
  "CUDA vs ROCm",
  "JS button click",
  "Next.js dark mode",
  "Japan expat taxes",
  "Custom React hook",
  "Huawei vs Nvidia",
];

export const MOCK_CHAT_HISTORY = MOCK_CHAT_HISTORY_TITLES.map((text) => ({
  id: uuidv4(),
  text,
}));
