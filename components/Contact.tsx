import { contact, type Lang } from "@/lib/data";

export default function Contact({ lang }: { lang: Lang }) {
  return (
    <section id="contact" className="contact">
      <h2>{contact.title[lang]}</h2>
      <p>{contact.text[lang]}</p>
      <div className="buttons">
        <a href={`mailto:${contact.email}`} className="button">
          {contact.emailButton[lang]}
        </a>
        {contact.whatsapp && (
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="button outline"
          >
            {contact.whatsappButton[lang]}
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
