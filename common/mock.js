import { v4 as uuidv4 } from "uuid";

export const MOCK_CHAT_HISTORY = [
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
].map((text) => ({
  id: uuidv4(),
  text,
}));

export const MOCK_CHAT_SESSION = [
  { actor: "USER", text: "Hey, I need help organizing my workday." },
  {
    actor: "ASSISTANT",
    text: "Sure! Do you want me to make a schedule for you?",
  },
  { actor: "USER", text: "Yeah, that would be great. I usually start at 9am." },
  {
    actor: "ASSISTANT",
    text: "Got it. How many hours do you usually work in a day?",
  },
  { actor: "USER", text: "About 8 hours, sometimes 9 if I have meetings." },
  {
    actor: "ASSISTANT",
    text: "Okay, let's aim for 8 hours and keep a little buffer. Do you want breaks included?",
  },
  { actor: "USER", text: "Yes, please. Otherwise, I forget to step away." },
  {
    actor: "ASSISTANT",
    text: "Noted. Do you prefer short breaks or a long lunch?",
  },
  { actor: "USER", text: "Both—a couple of short breaks and one lunch break." },
  { actor: "ASSISTANT", text: "Perfect. Any top priorities for tomorrow?" },
  {
    actor: "USER",
    text: "Yeah, I need to finish a report, reply to emails, and prep for a client call.",
  },
  {
    actor: "ASSISTANT",
    text: "Alright, let's put the report first thing in the morning when you're fresh.",
  },
  { actor: "USER", text: "Good idea. Emails after that?" },
  {
    actor: "ASSISTANT",
    text: "Exactly. Then lunch around noon, followed by the client call at 2pm?",
  },
  { actor: "USER", text: "Yes, the call is scheduled for 2 anyway." },
  {
    actor: "ASSISTANT",
    text: "Perfect, I'll block some prep time before that.",
  },
  { actor: "USER", text: "Great. What about after the call?" },
  {
    actor: "ASSISTANT",
    text: "We can slot in light tasks like organizing notes or planning for the next day.",
  },
  { actor: "USER", text: "That works. Can you summarize the whole schedule?" },
  {
    actor: "ASSISTANT",
    text: "Sure: 9–11 report writing, 11–12 emails, 12–1 lunch, 1–2 prep, 2–3 client call, 3–3:15 break, 3:15–5:30 light tasks, wrap up by 6.",
  },
];

export const MOCK_BILLING = [
  {
    id: uuidv4(),
    date: "August 1, 2025",
    item: "Pro tier",
    price: "$20.00",
  },
  {
    id: uuidv4(),
    date: "July 1, 2025",
    item: "Pro tier",
    price: "$20.00",
  },
  {
    id: uuidv4(),
    date: "June 1, 2025",
    item: "Pro tier",
    price: "$20.00",
  },
  {
    id: uuidv4(),
    date: "May 1, 2025",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "April 1, 2025",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "March 1, 2025",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "February 1, 2025",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "January 1, 2025",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "December 1, 2024",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "November 1, 2024",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "October 1, 2024",
    item: "Free tier",
    price: "$0.00",
  },
  {
    id: uuidv4(),
    date: "September 1, 2024",
    item: "Free tier",
    price: "$0.00",
  },
];
