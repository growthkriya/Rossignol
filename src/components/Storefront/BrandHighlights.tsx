import { Mountain, ShieldCheck, Footprints, Globe2 } from 'lucide-react';

const highlights = [
    {
        icon: Mountain,
        title: 'Mountain Heritage',
        description:
            'Discover a brand inspired by mountain sports and outdoor adventures.',
    },
    {
        icon: ShieldCheck,
        title: 'Quality & Craftsmanship',
        description:
            'Explore thoughtfully designed apparel and equipment for outdoor activities.',
    },
    {
        icon: Footprints,
        title: 'Outdoor Performance',
        description:
            'Find products designed for skiing, hiking and everyday adventures.',
    },
    {
        icon: Globe2,
        title: 'Global Brand',
        description:
            'Explore the world of Rossignol and its outdoor sports collections.',
    },
];

export default function BrandHighlights() {
    return (
        <section className="bg-white px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                {/* Section Heading */}
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-neutral-500 uppercase">
                        The Rossignol Experience
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                        Made for Every Adventure
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-neutral-500 sm:text-base">
                        Explore outdoor apparel and equipment inspired by
                        mountain sports, adventure and performance.
                    </p>
                </div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {highlights.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="group flex flex-col items-center text-center"
                            >
                                {/* Icon */}
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-neutral-200 transition-all duration-300 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white">
                                    <Icon size={28} strokeWidth={1.5} />
                                </div>

                                {/* Title */}
                                <h3 className="text-base font-bold text-neutral-900">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-3 max-w-xs text-sm leading-6 text-neutral-500">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
