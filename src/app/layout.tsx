import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "@/providers/QueryProvider";
import { Suspense } from "react";
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "XinChao Restaurant | A Little Taste of Vietnam",
  description:
    "Fresh Vietnamese favorites, from slow-simmered pho to crisp bánh mì. Come hungry, leave happy at XinChao Restaurant.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
       <Provider> 
          <Suspense fallback={<div className="h-22 bg-[#fbf8f1]" aria-hidden="true" />}>
            <Header />
          </Suspense>
          <main>
            {children}  
          </main>
          <Footer />
      </Provider> 
      </body>
    </html>
  );
}
