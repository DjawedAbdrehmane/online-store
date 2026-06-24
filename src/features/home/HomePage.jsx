import SEOHead from '@/components/SEOHead/SEOHead';
import HeroSlideshow from './components/HeroSlideshow/HeroSlideshow';
import CollectionList from './components/CollectionList/CollectionList';
import MatchingBracelets from './components/MatchingBracelets/MatchingBracelets';
import PersonalizedSection from './components/PersonalizedSection/PersonalizedSection';
import Marquee from '@/components/Marquee/Marquee';
import { SITE_DESCRIPTION } from '@/utils/constants';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Couple Bracelets"
        description={SITE_DESCRIPTION}
      />
      <main>
        <HeroSlideshow />
        <CollectionList />
        <Marquee />
        <MatchingBracelets />
        <PersonalizedSection />
      </main>
    </>
  );
}
