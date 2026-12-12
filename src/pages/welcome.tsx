import Header from '@/components/Storefront/Header';
import HeroSection from '@/components/Storefront/HeroSection';
import CategorySection from '@/components/Storefront/CategorySection';
import ActivitySection from '@/components/Storefront/ActivitySection';
import NewArrival from '@/components/Storefront/NewArrival';
import FeaturedCollection from '@/components/Storefront/FeaturedCollection';
import BrandHighlight from '@/components/Storefront/BrandHighlights';
import NewsLatter from '@/components/Storefront/NewsLetter';
import Footer from '@/components/Storefront/Footer';

import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Rossignol | Premium Outdoor Collection" />

            <Header />
            <HeroSection />
            <CategorySection />
            <ActivitySection />
            <NewArrival />
            <FeaturedCollection />
            <BrandHighlight />
            <NewsLatter />
            <Footer />
        </>
    );
}
