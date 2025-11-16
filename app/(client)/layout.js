import { Poppins } from "next/font/google";
import "./globals.css";
import Navigation from "./components/navigation/Navigation";
import Footer from "./components/footer/Footer";
import MailerLiteScript from "./components/mailerLite/MailerLiteScript";
import Whatsapp from './components/whatsapp/Whatsapp'

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: 'swap',
  adjustFontFallback: false
});

export const metadata = {
  title: "The Initiates Group",
  description: "Industrial Cleaners and Waste Managers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
      <MailerLiteScript />
        <Navigation/>
        {children}
        <Whatsapp />
        <Footer/>
        </body>
    </html>
  );
}
