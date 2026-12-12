import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Men Alpine Ski Jacket',
        price: '₹XXXX',
        image: `${import.meta.env.BASE_URL}images/storefront/Men-Alpine-Ski-Jacket.jpg`,
        href: '/products/men-alpine-ski-jacket',
    },
    {
        id: 2,
        name: 'Rossignol Ski Boots',
        price: '₹XXXX',
        image: `${import.meta.env.BASE_URL}images/storefront/Rossignol-Ski-Boots.jpg`,
        href: '/products/rossignol-ski-boots',
    },
    {
        id: 3,
        name: 'Outdoor Winter Gloves',
        price: '₹XXXX',
        image: `${import.meta.env.BASE_URL}images/storefront/Outdoor-Winter-Gloves.jpg`,
        href: '/products/outdoor-winter-gloves',
    },
    {
        id: 4,
        name: 'Adventure Backpack',
        price: '₹XXXX',
        image: `${import.meta.env.BASE_URL}images/storefront/Adventure-Backpack.jpg`,
        href: '/products/adventure-backpack',
    },
];

export default function NewArrivals() {
    return (
        <section className="bg-white px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                {/* Heading */}
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                            Latest Collection
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                            New Arrivals
                        </h2>
                    </div>

                    <Link
                        href="/new-arrivals"
                        className="inline-flex items-center gap-2 border-b border-neutral-900 pb-2 text-sm font-semibold"
                    >
                        View All Products
                        <ArrowUpRight size={17} />
                    </Link>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                    {products.map((product) => (
                        <div key={product.id} className="group">
                            {/* Product Image */}
                            <Link
                                href={product.href}
                                className="relative block aspect-[3/4] overflow-hidden bg-neutral-100"
                            >
                                <span className="absolute top-3 left-3 z-10 bg-white px-3 py-1.5 text-[9px] font-bold tracking-wider text-black uppercase">
                                    New
                                </span>

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </Link>

                            {/* Product Details */}
                            <div className="pt-4">
                                <h3 className="text-sm font-semibold text-neutral-900 sm:text-base">
                                    {product.name}
                                </h3>

                                <p className="mt-2 text-sm font-medium text-neutral-600">
                                    {product.price}
                                </p>

                                <Link
                                    href={product.href}
                                    className="mt-4 flex items-center justify-between border-b border-neutral-200 py-3 text-xs font-semibold tracking-wider uppercase transition-colors hover:border-neutral-900"
                                >
                                    View Product
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
