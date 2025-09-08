import { Provider } from "@/components/chakra/provider";

import "./globals.css";

export const metadata = {
  title: "Asuna · Your AI Anime Companion",
  description: "Your AI Anime Companion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
