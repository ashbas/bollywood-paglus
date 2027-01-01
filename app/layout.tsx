import type { Metadata } from "next";
import "@fontsource/baloo-2/500.css";
import "@fontsource/baloo-2/700.css";
import "./globals.css";
import Posters from "./Posters";


export const metadata: Metadata = {
  title: "Bollywood Paglus",
  description: "Bollywood trivia and party games for filmy fans.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Posters />
        {children}
      </body>
    </html>
  );
}
