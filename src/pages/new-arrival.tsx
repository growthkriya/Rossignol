
import { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Heart } from 'lucide-react';

import Header from '@/components/Storefront/Header';
import Footer from '@/components/Storefront/Footer';

// Product information received from Laravel.
interface Product {
    id: number;
    name: string;
    slug: string;
    sku: string;
    regular_price: string | number;
    sale_price: string | number | null;
    short_description: string | null;
    image_url: string | null;
    categories: {
        id: number;
        name: string;
        slug: string;
    }[];
}

// Laravel pagination link structure.
interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

// Laravel paginator response.
interface ProductPaginator {
    data: Product[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
}

// Props passed by the Inertia controller.
interface Props {
    products: ProductPaginator;
}

// Browser storage key for the guest wishlist.
const WISHLIST_KEY = 'timy-sports-wishlist';

// Format prices in Indian Rupees.
const formatPrice = (price: string | number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(Number(price));
};

export default function NewArrivals({ products }: Props) {

    // Store wishlist product IDs in React state.
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [wishlistLoaded, setWishlistLoaded] = useState(false);

    // Load the guest wishlist when the page first opens.
    useEffect(() => {
        try {
            const savedWishlist = localStorage.getItem(WISHLIST_KEY);

            if (savedWishlist) {
                const parsed = JSON.parse(savedWishlist);

                if (Array.isArray(parsed)) {
                    setWishlist(parsed);
                }
            }
        } catch {
            // Clear invalid saved wishlist data.
            localStorage.removeItem(WISHLIST_KEY);
        }

        setWishlistLoaded(true);
    }, []);

    // Save wishlist changes to browser storage.
    useEffect(() => {
        if (wishlistLoaded) {
            localStorage.setItem(
                WISHLIST_KEY,
                JSON.stringify(wishlist)
            );
        }
    }, [wishlist, wishlistLoaded]);

    // Add or remove a product from the wishlist.
    const toggleWishlist = (productId: number) => {
        setWishlist((current) =>
            current.includes(productId)
                ? current.filter((id) => id !== productId)
                : [...current, productId]
        );
    };

    // Safely read products from the Laravel paginator.
    const productList = products?.data ?? [];

    return (
        <>
            {/* Set the browser page title. */}
            <Head title="New Arrivals | Timy Sports" />

            {/* Shared website header. */}
            <Header />

            {/* Main New Arrivals content. */}
            <main className="min-h-screen bg-white px-4 py-12 text-black sm:px-8 lg:px-12">
                <div className="mx-auto max-w-[1440px]">

                    {/* Page heading and product count. */}
                    <div className="mb-10 border-b border-neutral-200 pb-8">
                        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                            Latest Collection
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                            New Arrivals
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-600">
                            Explore the latest additions to our outdoor collection.
                        </p>

                        <p className="mt-4 text-xs text-neutral-500">
                            {products?.total ?? 0} Products
                        </p>
                    </div>

                    {/* Display products received from Laravel. */}
                    {productList.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-6">

                            {productList.map((product) => {

                                // Check whether this product is wishlisted.
                                const isWishlisted = wishlist.includes(product.id);

                                return (
                                    <div
                                        key={product.id}
                                        className="group min-w-0"
                                    >

                                        {/* Product image and badges. */}
                                        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">

                                            {/* Product image links to its detail page. */}
                                            <Link
                                                href={`/products/${product.slug}`}
                                                className="block h-full w-full"
                                            >
                                                {product.image_url ? (
                                                    <img
                                                        src={product.image_url}
                                                        alt={product.name}
                                                        loading="lazy"
                                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    // Fallback when a product has no image.
                                                    <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                                                        Image unavailable
                                                    </div>
                                                )}
                                            </Link>

                                            {/* New Arrival badge. */}
                                            <span className="absolute top-3 left-3 bg-white px-3 py-1.5 text-[9px] font-bold tracking-wider text-black uppercase">
                                                New
                                            </span>

                                            {/* Wishlist toggle button. */}
                                            <button
                                                type="button"
                                                onClick={() => toggleWishlist(product.id)}
                                                aria-label={
                                                    isWishlisted
                                                        ? 'Remove from wishlist'
                                                        : 'Add to wishlist'
                                                }
                                                aria-pressed={isWishlisted}
                                                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                                            >
                                                <Heart
                                                    size={19}
                                                    className={
                                                        isWishlisted
                                                            ? 'fill-red-500 text-red-500'
                                                            : 'text-neutral-800'
                                                    }
                                                />
                                            </button>
                                        </div>

                                        {/* Product name and pricing. */}
                                        <div className="pt-4">

                                            <Link href={`/products/${product.slug}`}>
                                                <h2 className="text-sm font-semibold text-neutral-900 transition hover:text-neutral-500 sm:text-base">
                                                    {product.name}
                                                </h2>
                                            </Link>

                                            {/* Show sale price and original price. */}
                                            {product.sale_price ? (
                                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                                    <span className="text-sm font-semibold text-black">
                                                        {formatPrice(product.sale_price)}
                                                    </span>

                                                    <span className="text-xs text-neutral-400 line-through">
                                                        {formatPrice(product.regular_price)}
                                                    </span>
                                                </div>
                                            ) : (
                                                <p className="mt-2 text-sm font-medium text-neutral-700">
                                                    {formatPrice(product.regular_price)}
                                                </p>
                                            )}

                                            {/* Link to the future product detail route. */}
                                            <Link
                                                href={`/products/${product.slug}`}
                                                className="mt-4 flex items-center justify-between border-b border-neutral-200 py-3 text-xs font-semibold tracking-wider uppercase transition-colors hover:border-neutral-900"
                                            >
                                                View Product
                                                <ArrowUpRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        // Empty state when no New Arrival products exist.
                        <div className="py-20 text-center">
                            <h2 className="text-xl font-semibold text-black">
                                No New Arrivals Yet
                            </h2>

                            <p className="mt-2 text-sm text-neutral-500">
                                New products will appear here soon.
                            </p>

                            <Link
                                href="/"
                                className="mt-6 inline-block border-b border-black pb-1 text-sm font-semibold text-black"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    )}

                    {/* Laravel pagination controls. */}
                    {products?.last_page > 1 && (
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                            {products.links.map((link, index) => (
                                link.url ? (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        preserveScroll
                                        className={`min-w-10 border px-3 py-2 text-center text-sm ${
                                            link.active
                                                ? 'border-black bg-black text-white'
                                                : 'border-neutral-200 text-neutral-700 hover:border-black'
                                        }`}
                                    >
                                        {link.label
                                            .replace('&laquo;', '«')
                                            .replace('&raquo;', '»')}
                                    </Link>
                                ) : (
                                    <span
                                        key={index}
                                        className="min-w-10 border border-neutral-100 px-3 py-2 text-center text-sm text-neutral-300"
                                    >
                                        {link.label
                                            .replace('&laquo;', '«')
                                            .replace('&raquo;', '»')}
                                    </span>
                                )
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Shared website footer. */}
            <Footer />
        </>
    );
}
