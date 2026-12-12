
import { useState } from 'react';
import { Head } from '@inertiajs/react';

import Header from '@/components/Storefront/Header';
import Footer from '@/components/Storefront/Footer';

// Define the structure of a product image.
interface ProductImage {
    id: number;
    image_url: string;
    alt_text: string | null;
    is_primary: boolean;
}

// Define the structure of a product color.
interface ProductColor {
    id: number;
    name: string;
    slug: string;
    color_code: string | null;
    images: ProductImage[];
}

// Define the product information received from Laravel.
interface Product {
    id: number;
    name: string;
    slug: string;
    sku: string;
    brand: string | null;
    short_description: string | null;
    description: string | null;
    regular_price: string | number;
    sale_price: string | number | null;
    stock_quantity: number;
    manage_stock: boolean;
    categories: {
        id: number;
        name: string;
        slug: string;
    }[];
    colors: ProductColor[];
}

// Define the props passed by the Laravel controller.
interface Props {
    product: Product;
}

// Product Detail Page component.
export default function ProductShow({ product }: Props) {

    // Get the first available color for the initial gallery.
    const firstColor = product.colors?.[0] ?? null;

    // Store the currently selected color.
    const [selectedColor, setSelectedColor] =
        useState<ProductColor | null>(firstColor);

    // Store the currently selected gallery image index.
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Get images belonging to the selected color.
    const galleryImages = selectedColor?.images ?? [];

    // Get the currently active main image.
    const activeImage = galleryImages[activeImageIndex] ?? null;

    return (
        <>
            {/* Set the browser tab title. */}
            <Head title={`${product.name} | Timy Sports`} />

            {/* Display the shared website header. */}
            <Header />

            {/* Main Product Detail content. */}
            <main className="min-h-screen bg-white px-4 py-10 text-black sm:px-8 lg:px-12">

                {/* Keep the content within the website's standard width. */}
                <div className="mx-auto max-w-[1440px]">

                    {/* Product gallery section. */}
                    <section className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">

                        {/* Main image and thumbnails. */}
                        <div className="min-w-0">

                            {/* Main product image. */}
                            <div className="aspect-[4/5] overflow-hidden bg-neutral-100">

                                {activeImage ? (
                                    <img
                                        src={activeImage.image_url}
                                        alt={activeImage.alt_text || product.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    // Show a fallback when no product image exists.
                                    <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                                        Product image unavailable
                                    </div>
                                )}

                            </div>

                            {/* Thumbnail images. */}
                            {galleryImages.length > 1 && (
                                <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">

                                    {galleryImages.map((image, index) => (
                                        <button
                                            key={image.id}
                                            type="button"
                                            onClick={() => setActiveImageIndex(index)}
                                            aria-label={`View product image ${index + 1}`}
                                            aria-pressed={activeImageIndex === index}
                                            className={`aspect-square overflow-hidden border ${
                                                activeImageIndex === index
                                                    ? 'border-black'
                                                    : 'border-neutral-200 hover:border-neutral-500'
                                            }`}
                                        >
                                            {/* Thumbnail preview. */}
                                            <img
                                                src={image.image_url}
                                                alt={image.alt_text || product.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </button>
                                    ))}

                                </div>
                            )}

                        </div>

                        {/* Temporary product information area. */}
                        <div className="py-2 lg:py-6">

                            <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 uppercase">
                                Product Details
                            </p>

                            <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                                {product.name}
                            </h1>

                            <p className="mt-3 text-sm text-neutral-500">
                                SKU: {product.sku}
                            </p>

                            {/* Show the selected color name when available. */}
                            {selectedColor && (
                                <p className="mt-6 text-sm text-neutral-700">
                                    Color: {selectedColor.name}
                                </p>
                            )}

                        </div>

                    </section>

                </div>

            </main>

            {/* Display the shared website footer. */}
            <Footer />
        </>
    );
}
