import type { Metadata } from "next";
import { Heebo, Secular_One } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const secularOne = Secular_One({
  variable: "--font-secular",
  subsets: ["hebrew", "latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "OK Movement | עודד כחלון - טיפול תנועתי",
    template: "%s | OK Movement",
  },
  description: "מהנדס בניין ומומחה תנועה. טיפול תנועתי אישי בסטודיו באשקלון ובזום. קביעת תור אונליין.",
  keywords: "טיפול תנועתי, עודד כחלון, OK Movement, אשקלון, שיקום תנועתי, כאבי גב",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "OK Movement | עודד כחלון - טיפול תנועתי",
    description: "מהנדס בניין ומומחה תנועה. טיפול תנועתי אישי בסטודיו ובזום.",
    locale: "he_IL",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body
        className={`${heebo.variable} ${secularOne.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
