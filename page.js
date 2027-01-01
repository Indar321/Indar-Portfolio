import Hero from './Hero';
import ContactForm from './ContactForm';

// Edit this list to change the "My work" cards.
const projects = [
  { name: 'Virox', text: 'Independent Indian streetwear brand: oversized graphic tees.', url: 'https://virox.in' },
  { name: 'Digital Trade', text: 'Content on AI, technology, business, design and marketing.', url: 'https://digital-trade.in' },
  { name: 'DIGITALTRADE Studio', text: 'Logo design, brand identity, web development, Shopify and Blogger themes.' },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="work" className="sec">
        <h2>My work</h2>
        <div className="grid">
          {projects.map((p) => {
            const Tag = p.url ? 'a' : 'div';
            return (
              <Tag key={p.name} className="card" href={p.url}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </Tag>
            );
          })}
        </div>
      </section>
      <section id="contact" className="sec">
        <h2>Contact me</h2>
        <ContactForm />
      </section>
    </main>
  );
}
