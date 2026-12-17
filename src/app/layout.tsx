import type { Metadata } from "next";
import { Cairo, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { DirectionProvider } from "@/shared/components/ui/direction";
import "./globals.css";
import Navbar from "@/shared/components/organisms/Navbar";
import Footer from "@/shared/components/organisms/Footer";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import NextAuthProvider from "@/providers/NextAuthProvider";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aqar Road",
  description: "A real estate platform that connects property seekers with property owners and real estate agents",
};

// The locale is read from a cookie so a single URL can be served in Arabic or
// English. Allow the root layout to block prerendering to resolve it.
export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const messages = await getMessages();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      className={`${cairo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider locale={locale} messages={messages}>
         <NextAuthProvider>

     <ReactQueryProvider>
            <Navbar />
            <DirectionProvider direction={direction}>{children}</DirectionProvider>
            <Footer />
          </ReactQueryProvider>




         </NextAuthProvider>

        </NextIntlClientProvider>
      </body>
    </html>
  );
}
