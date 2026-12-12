import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

const categories = [
    {
        name: 'Men',
        subtitle: 'Explore Men Collection',
        href: '/men',
        image: `${import.meta.env.BASE_URL}images/storefront/Men-ski-jackets.jpg`,
    },
    {
        name: 'Women',
        subtitle: 'Explore Women Collection',
        href: '/women',
        image: `${import.meta.env.BASE_URL}images/storefront/women-snow-mountain-collections.jpg`,
    },
    {
        name: 'Kids',
        subtitle: 'Explore Kids Collection',
        href: '/kids',
        image: `${import.meta.env.BASE_URL}images/storefront/kids-outdoor-collections.jpg`,
    },
    {
        name: 'Activities',
        subtitle: 'Find Your Adventure',
        href: '/activities',
        image: `${import.meta.env.BASE_URL}images/storefront/Activities-Mountain-hiking-adventure.jpg`,
    },
];

export default function CategorySection() {
    return (
        <section className="bg-white px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                            Find Your Style
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                            Shop by Category
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-6 text-neutral-500">
                        Discover premium collections made for every adventure,
                        every journey and every generation.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category) => (
                        <Link
                            key={category.name}
                            href={category.href}
                            className="group relative block h-[360px] overflow-hidden bg-neutral-200 sm:h-[400px]"
                        >
                            <img
                                src={category.image}
                                alt={`${category.name} outdoor collection`}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                onError={(e) => {
                                    console.error(
                                        'Image not found:',
                                        category.image,
                                    );
                                    e.currentTarget.style.opacity = '0';
                                }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                <p className="mb-2 text-[10px] font-semibold tracking-[0.25em] text-white/70 uppercase">
                                    {category.subtitle}
                                </p>

                                <div className="flex items-center justify-between">
                                    <h3 className="text-2xl font-bold text-white">
                                        {category.name}
                                    </h3>

                                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                                        <ArrowUpRight size={20} />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
