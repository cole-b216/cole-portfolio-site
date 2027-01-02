import { Bricolage_Grotesque, Pixelify_Sans } from "next/font/google";
import { me } from "@/data/portfolio";
import "./globals.css";
import Link from "next/link";
import NavLinks from "../components/NavLinks";
import Footer from "../components/Footer";


const font = Bricolage_Grotesque({ subsets: ["latin"] });
const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--pixel" });
export const metadata = { title: me.name, description: me.intro, };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={pixel.variable}
    >
      <body className={font.className}>
        <nav>
          <Link href="/projects">{me.name}</Link>
          <span>
            <NavLinks />
          </span>
        </nav>
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
