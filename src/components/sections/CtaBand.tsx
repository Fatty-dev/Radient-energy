import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function CtaBand() {
  return (
    <section className="bg-lime-100">
      <Container className="flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Talk to Radiant about investment, technology or projects.</h2>
          <p className="mt-3 text-slate-600">Tell us who you are and what you have in mind. Enquiries are routed to the right conversation from the first message.</p>
        </div>
        <Button href="/contact" className="shrink-0">Start a conversation</Button>
      </Container>
    </section>
  );
}
