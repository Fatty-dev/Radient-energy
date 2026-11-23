import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="This page could not be found." intro="The page you are looking for may have moved or does not exist." />
      <Section><Button href="/">Return to the homepage</Button></Section>
    </>
  );
}
