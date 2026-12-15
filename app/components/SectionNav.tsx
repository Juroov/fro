type Item = { label: string; href: string };

export default function SectionNav({ items, activeHref }: { items: Item[]; activeHref: string }) {
  return <nav className="section-nav" aria-label="Primary navigation"><ul>{items.map(item => (
    <li key={item.href}><a href={item.href} aria-current={item.href === activeHref ? "location" : undefined}>{item.label}</a></li>
  ))}</ul></nav>;
}
