import "@/styles/globals.css";
import { Poppins, Playfair_Display, Great_Vibes } from "next/font/google";
import Layout from "@/components/Layout";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export default function App({ Component, pageProps }) {
  return (
    <div className={`${poppins.variable} ${playfair.variable} ${script.variable} font-sans`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
