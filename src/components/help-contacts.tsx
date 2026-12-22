export function HelpContacts({ contacts }: { contacts: { label: string; value: string; href: string }[] }) {
  return (
    <ul className="contacts">
      {contacts.map((c) => (
        <li key={c.value}><a href={c.href}><span>{c.label}</span><strong>{c.value}</strong></a></li>
      ))}
    </ul>
  );
}
