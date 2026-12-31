import { telUrl, type Edition } from "@/lib/invite";

export function Contacts({ contacts }: Pick<Edition, "contacts">) {
  return (
    <address className="contacts">
      <h3>For any questions, please call</h3>
      <ul>
        {contacts.map(({ name, phone }) => (
          <li key={phone}>
            {name}
            <a href={telUrl(phone)}>{phone}</a>
          </li>
        ))}
      </ul>
    </address>
  );
}
