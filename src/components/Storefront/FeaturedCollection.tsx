import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedCollection() {
    return (
        <section className="bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
            <div className="relative mx-auto min-h-[480px] max-w-[1440px] overflow-hidden bg-neutral-900 sm:min-h-[550px]">
                {/* Background Image */}
                <img
                    src={`${import.meta.env.BASE_URL}images/storefront/featured-collection.jpg`}
                    alt="Rossignol mountain outdoor collection"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

                {/* Content */}
                <div className="relative flex min-h-[480px] items-center px-6 py-16 sm:min-h-[550px] sm:px-12 lg:px-20">
                    <div className="max-w-xl text-white">
                        <p className="mb-5 text-xs font-semibold tracking-[0.35em] text-white/70 uppercase">
                            Discover The Collection
                        </p>

                        <h2 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl text-white">
                            Built for the
                            <span className="block text-neutral-300">
                                Mountains.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-md text-sm leading-7 text-white/80 sm:text-base">
                            Discover premium outdoor apparel and equipment
                            designed for your next mountain adventure.
                        </p>

                        <Link
                            href="/activities/ski-and-snow"
                            className="mt-9 inline-flex items-center gap-4 bg-white px-7 py-4 text-xs font-bold tracking-wider text-black uppercase transition hover:bg-neutral-200"
                        >
                            Explore Collection
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
