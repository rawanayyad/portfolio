import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>{contact.title}</h2>
      <p>{contact.text}</p>
      <div className="buttons">
        <a href={`mailto:${contact.email}`} className="button">
          Send me an email
        </a>
        {contact.whatsapp && (
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="button outline"
          >
            Message me on WhatsApp
          </a>
        )}
      </div>
      {/* The email is also written, for visitors who have no email app */}
      <p className="links">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
    </section>
  );
}
