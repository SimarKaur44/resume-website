import { contact } from "@/lib/content";

export function ContactLinks({ doc, docLabel, docName }: { doc: string | null; docLabel: string; docName: string }) {
  return (
    <ul className="contact-list">
      <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
      <li><span>LinkedIn</span><a href={contact.linkedin} target="_blank" rel="noreferrer">simarpreet-kaur</a></li>
      <li><span>GitHub</span><a href={contact.github} target="_blank" rel="noreferrer">SimarKaur44</a></li>
      <li>
        <span>{docLabel}</span>
        {doc ? <a href={doc} download>Download PDF</a> : <em className="missing">To be added: {docName}</em>}
      </li>
    </ul>
  );
}
