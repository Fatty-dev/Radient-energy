import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { siteConfig } from '@/data/site';

export function LegalPage({ title }: { title: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} />
      <Section>
        <div className="max-w-3xl space-y-4 text-slate-600">
          <p>[{title.toUpperCase()} CONTENT TO BE SUPPLIED]</p>
          <p>This page should be reviewed and completed by {siteConfig.name} before launch. Contact: {siteConfig.email}.</p>
        </div>
      </Section>
    </>
  );
}
