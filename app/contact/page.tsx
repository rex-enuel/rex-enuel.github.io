import { ContactHero, ContactForm, ContactInfo } from '@/components/contact';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      <ContactHero />
      <ContactForm />
      <ContactInfo />
    </main>
  );
}