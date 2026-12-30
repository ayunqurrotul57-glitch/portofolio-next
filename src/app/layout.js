import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://portofolio-next-ayun-smkn1.vercel.app"),
  title: {
    default: "  Qurrotul A'yun | Portofolio",
    template: "%s | Qurrotul A'yun",
  },
  description:
    "Portofolio Qurrotul A'yun, siswi SMKN 1 Bangil calon Junior Web Developer di Kelas Industri UBIG.",
  openGraph: {
    title: "Qurrotul A'yun | Portofolio",
    description:
      "Portofolio Qurrotul A'yun, siswi SMKN 1 Bangil calon Junior Web Developer di Kelas Industri UBIG.",
    siteName: "Portofolio Qurrotul A'yun",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div className="flex-grow">{children}</div>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}