import { FaGithub, FaLinkedin, FaItchIo } from "react-icons/fa";
import NavLinks from "./NavLinks";
import PixelArt from "./PixelArt";
import { me } from "@/data/portfolio";

const socials = { github: FaGithub, linkedin: FaLinkedin, itchio: FaItchIo };

export default function Footer() {
    return (
        <footer>
            <div className="row">
                {Object.entries(socials).map(([name, Icon]) =>
                    me.links[name] ? (
                    <a key={name} href={me.links[name]} aria-label={name}>
                        <Icon size={30} />
                     </a>
                    ) : null,
                )}
            </div>
            <div className="row">
                <NavLinks />
                <a href={me.resume} download>
                    Resume <PixelArt name="download" size={16} />
                </a>
            </div>
            <p className="muted">
                Made with Next.js, React and TypeScript. Icons from React Icons.
                Deployed on Vercel.
            </p>
    </footer>
    );
}