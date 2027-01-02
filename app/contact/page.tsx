import ContactForm from "@/components/ContactForm";
import PixelArt from "@/components/PixelArt";
import { about } from "@/data/about";
import { me } from "@/data/portfolio";

export default function ContactPage() {
  return (
    <>
    <div className="split">
      <div>
        <h1>Reach out!</h1>
        <p className="intro">
          Have a question about my work, any opportunities, or chat about games? {" "}
          <a href={me.links.email}>Email me</a> or use the contact form below 
          and I will get back as soon as I can!
        </p>
        <PixelArt name="mail_icon" size={256}/>
      </div>
        <ContactForm endpoint={about.formEndpoint} />
    </div>
    </>
  );
}
