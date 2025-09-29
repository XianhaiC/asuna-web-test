import { Provider } from "@/components/chakra/provider";
import { AsunaLanguageProvider } from "@/contexts/AsunaLanguage";

import "./globals.css";

export const metadata = {
  title: "Asuna · Your AI Anime Companion",
  description: "Your AI Anime Companion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <AsunaLanguageProvider>{children}</AsunaLanguageProvider>
        </Provider>
      </body>
    </html>
  );
}
