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
          Have a question about my work or an opportunity, or want to chat about games? {" "}
          <a href={`mailto:${me.email}`}>Email me</a> or use the contact form and I will get back as soon as I can!
        </p>
        <PixelArt name="mail_icon" size={256}/>
      </div>
        <ContactForm endpoint={about.formEndpoint} />
    </div>
    </>
  );
}
