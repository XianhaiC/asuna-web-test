import { v4 as uuidv4 } from "uuid";

export const MOCK_ACCOUNT = {
  fullName: "Eric Liu",
  email: "eric@asuna.ai",
  profilePicUrl: "/mock/avatar.jpg",
};

export const MOCK_CHAT_HISTORY = Array.from({ length: 100 }, (_, i) => i).map(
  (_, i) => ({
    id: uuidv4(),
    text: `This is item ${i + 1}.`,
  })
);
