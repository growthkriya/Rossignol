
import { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Heart,
    SlidersHorizontal,
    X,
    ChevronDown,
} from 'lucide-react';

import Header from '@/components/Storefront/Header';
import Footer from '@/components/Storefront/Footer';

// Product structure used by the frontend sample data.
interface Product {
    id: number;
    name: string;
    slug: string;
    category: string;
    colors: string[];
    regularPrice: number;
    salePrice: number | null;
    featured: boolean;
    dateAdded: number;
    image: string;
}

// Temporary Kids collection products using available storefront images.
const sampleProducts: Product[] = [
    // Kids jackets.
    { id: 1, name: 'Kids Alpine Ski Jacket', slug: 'kids-alpine-ski-jacket', category: 'Jackets', colors: ['Blue', 'Black'], regularPrice: 8999, salePrice: 7499, featured: true, dateAdded: 15, image: `${import.meta.env.BASE_URL}images/storefront/kids-outdoor-collections.jpg` },
    { id: 2, name: 'Kids Insulated Snow Jacket', slug: 'kids-insulated-snow-jacket', category: 'Jackets', colors: ['Red', 'Blue'], regularPrice: 9999, salePrice: null, featured: true, dateAdded: 14, image: `${import.meta.env.BASE_URL}images/storefront/Men-Alpine-Ski-Jacket.jpg` },
    { id: 3, name: 'Kids Mountain Shell Jacket', slug: 'kids-mountain-shell-jacket', category: 'Jackets', colors: ['Green', 'Grey'], regularPrice: 7499, salePrice: 6499, featured: false, dateAdded: 13, image: `${import.meta.env.BASE_URL}images/storefront/hiking-jacket.jpg` },
    // Kids bottoms.
    { id: 4, name: 'Kids Ski Pants', slug: 'kids-ski-pants', category: 'Bottoms', colors: ['Black', 'Blue'], regularPrice: 5999, salePrice: null, featured: true, dateAdded: 12, image: `${import.meta.env.BASE_URL}images/storefront/Ski Clothing.jpg` },
    { id: 5, name: 'Kids Waterproof Snow Pants', slug: 'kids-waterproof-snow-pants', category: 'Bottoms', colors: ['Blue', 'Red'], regularPrice: 6499, salePrice: 5499, featured: false, dateAdded: 11, image: `${import.meta.env.BASE_URL}images/storefront/snow-ski.jpg` },
    { id: 6, name: 'Kids Outdoor Hiking Trousers', slug: 'kids-outdoor-hiking-trousers', category: 'Bottoms', colors: ['Grey', 'Green'], regularPrice: 3999, salePrice: null, featured: false, dateAdded: 10, image: `${import.meta.env.BASE_URL}images/storefront/Hiking & Trekking.jpg` },
    // Kids layers.
    { id: 7, name: 'Kids Thermal Base Layer', slug: 'kids-thermal-base-layer', category: 'Layers', colors: ['Black', 'White'], regularPrice: 2499, salePrice: 1999, featured: true, dateAdded: 9, image: `${import.meta.env.BASE_URL}images/storefront/Ski Clothing.jpg` },
    { id: 8, name: 'Kids Performance Mid Layer', slug: 'kids-performance-mid-layer', category: 'Layers', colors: ['Blue', 'Grey'], regularPrice: 3499, salePrice: null, featured: false, dateAdded: 8, image: `${import.meta.env.BASE_URL}images/storefront/hiking-jacket.jpg` },
    { id: 9, name: 'Kids Fleece Hoodie', slug: 'kids-fleece-hoodie', category: 'Layers', colors: ['Red', 'Green'], regularPrice: 2999, salePrice: 2499, featured: false, dateAdded: 7, image: `${import.meta.env.BASE_URL}images/storefront/Rossignol Black Ski Jacket Front View.jpg` },
    // Kids footwear.
    { id: 10, name: 'Kids Alpine Ski Boots', slug: 'kids-alpine-ski-boots', category: 'Footwear', colors: ['Black', 'White'], regularPrice: 12999, salePrice: 11499, featured: true, dateAdded: 6, image: `${import.meta.env.BASE_URL}images/storefront/Rossignol-Ski-Boots.jpg` },
    { id: 11, name: 'Kids Outdoor Shoes', slug: 'kids-outdoor-shoes', category: 'Footwear', colors: ['Grey', 'Blue'], regularPrice: 5999, salePrice: null, featured: false, dateAdded: 5, image: `${import.meta.env.BASE_URL}images/storefront/shoes.jpg` },
    // Kids accessories.
    { id: 12, name: 'Kids Winter Sports Gloves', slug: 'kids-winter-sports-gloves', category: 'Accessories', colors: ['Black', 'Red'], regularPrice: 1499, salePrice: 1199, featured: false, dateAdded: 4, image: `${import.meta.env.BASE_URL}images/storefront/Outdoor-Winter-Gloves.jpg` },
    { id: 13, name: 'Kids Ski Helmet', slug: 'kids-ski-helmet', category: 'Accessories', colors: ['White', 'Blue'], regularPrice: 4999, salePrice: null, featured: true, dateAdded: 3, image: `${import.meta.env.BASE_URL}images/storefront/helmets.jpg` },
    { id: 14, name: 'Kids Sports Goggles', slug: 'kids-sports-goggles', category: 'Accessories', colors: ['Black', 'Green'], regularPrice: 1799, salePrice: null, featured: false, dateAdded: 2, image: `${import.meta.env.BASE_URL}images/storefront/googles.jpg` },
    { id: 15, name: 'Kids Ski Accessories Set', slug: 'kids-ski-accessories-set', category: 'Accessories', colors: ['Grey', 'Blue'], regularPrice: 1999, salePrice: 1699, featured: false, dateAdded: 1, image: `${import.meta.env.BASE_URL}images/storefront/Ski poles for alpine skiing..jpg` },
];

// Product categories.
const categories = ['Jackets', 'Bottoms', 'Layers', 'Footwear', 'Accessories'];

// Available product colors.
const colors = [
    { name: 'Black', hex: '#171717' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Blue', hex: '#334e70' },
    { name: 'Red', hex: '#b83232' },
    { name: 'Grey', hex: '#929292' },
    { name: 'Green', hex: '#42634b' },
];

// Available sizes.
// Kids clothing sizes and footwear sizes used by the sample filters.
const sizes = ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y', '14Y', '28', '29', '30', '31', '32', '33', '34', '35', '36'];

// Product specification filter options.
const warmthOptions = ['Light', 'Medium', 'Warm'];
const waterproofOptions = ['Water Resistant', 'Waterproof'];
const breathabilityOptions = ['Low', 'Medium', 'High'];

// Price ranges in Indian Rupees.
const priceRanges = [
    { label: 'Under ₹5,000', min: 0, max: 4999 },
    { label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
    { label: '₹10,001 – ₹15,000', min: 10001, max: 15000 },
    { label: 'Above ₹15,000', min: 15001, max: Infinity },
];

// Demo product specifications for frontend filtering.
// Replace these with actual product attributes when backend integration begins.
const productAttributes: Record<number, {
    sizes: string[];
    warmth: string;
    waterproofness: string;
    breathability: string;
}> = {
    1: { sizes: ['6Y', '8Y', '10Y', '12Y'], warmth: 'Warm', waterproofness: 'Waterproof', breathability: 'High' },
    2: { sizes: ['8Y', '10Y', '12Y', '14Y'], warmth: 'Warm', waterproofness: 'Waterproof', breathability: 'Medium' },
    3: { sizes: ['6Y', '8Y', '10Y', '12Y'], warmth: 'Medium', waterproofness: 'Water Resistant', breathability: 'High' },
    4: { sizes: ['6Y', '8Y', '10Y', '12Y', '14Y'], warmth: 'Warm', waterproofness: 'Waterproof', breathability: 'Medium' },
    5: { sizes: ['8Y', '10Y', '12Y', '14Y'], warmth: 'Warm', waterproofness: 'Waterproof', breathability: 'High' },
    6: { sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'], warmth: 'Light', waterproofness: 'Water Resistant', breathability: 'High' },
    7: { sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'], warmth: 'Medium', waterproofness: 'Water Resistant', breathability: 'High' },
    8: { sizes: ['6Y', '8Y', '10Y', '12Y'], warmth: 'Medium', waterproofness: 'Water Resistant', breathability: 'Medium' },
    9: { sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'], warmth: 'Warm', waterproofness: 'Water Resistant', breathability: 'Medium' },
    10: { sizes: ['28', '29', '30', '31', '32', '33', '34', '35'], warmth: 'Warm', waterproofness: 'Waterproof', breathability: 'Medium' },
    11: { sizes: ['28', '29', '30', '31', '32', '33', '34', '35', '36'], warmth: 'Light', waterproofness: 'Water Resistant', breathability: 'High' },
    12: { sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'], warmth: 'Warm', waterproofness: 'Water Resistant', breathability: 'Medium' },
    13: { sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'], warmth: 'Warm', waterproofness: 'Waterproof', breathability: 'Medium' },
    14: { sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'], warmth: 'Light', waterproofness: 'Water Resistant', breathability: 'High' },
    15: { sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'], warmth: 'Medium', waterproofness: 'Water Resistant', breathability: 'Medium' },
};

// Format product prices in Indian Rupees.
const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(price);

// Get the actual selling price.
const getPrice = (product: Product) =>
    product.salePrice ?? product.regularPrice;

// Products displayed on each page.
const PRODUCTS_PER_PAGE = 12;

// Reusable checkbox filter option.
function FilterCheckbox({
    label,
    checked,
    onChange,
}: {
    label: string;
    checked: boolean;
    onChange: () => void;
}) {
    return (
        <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-neutral-700 hover:text-black">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="h-4 w-4 accent-black"
            />
            {label}
        </label>
    );
}

export default function Kids() {
    // Sorting selection.
    const [sortBy, setSortBy] = useState('featured');

    // Selected filter values.
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedWarmth, setSelectedWarmth] = useState<string[]>([]);
    const [selectedWaterproof, setSelectedWaterproof] = useState<string[]>([]);
    const [selectedBreathability, setSelectedBreathability] = useState<string[]>([]);
    const [selectedPriceRange, setSelectedPriceRange] = useState<string[]>([]);

    // Desktop dropdown state.
    const [openFilter, setOpenFilter] = useState<string | null>(null);

    // Mobile filter panel state.
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    // Pagination and wishlist state.
    const [currentPage, setCurrentPage] = useState(1);
    const [wishlist, setWishlist] = useState<number[]>([]);

    // Toggle a multi-select filter option.
    const toggleOption = (
        value: string,
        selected: string[],
        update: (values: string[]) => void,
    ) => {
        update(
            selected.includes(value)
                ? selected.filter((item) => item !== value)
                : [...selected, value],
        );
        setCurrentPage(1);
    };

    // Reset all filters and sorting.
    const clearFilters = () => {
        setSortBy('featured');
        setSelectedCategories([]);
        setSelectedSizes([]);
        setSelectedColors([]);
        setSelectedWarmth([]);
        setSelectedWaterproof([]);
        setSelectedBreathability([]);
        setSelectedPriceRange([]);
        setCurrentPage(1);
    };

    // Toggle wishlist product.
    const toggleWishlist = (productId: number) => {
        setWishlist((current) =>
            current.includes(productId)
                ? current.filter((id) => id !== productId)
                : [...current, productId],
        );
    };

    // Filter and sort the sample products.
    const filteredProducts = useMemo(() => {
        let result = [...sampleProducts];

        result = result.filter((product) => {
            const attributes = productAttributes[product.id];

            if (
                selectedCategories.length > 0 &&
                !selectedCategories.includes(product.category)
            ) return false;

            if (
                selectedSizes.length > 0 &&
                !attributes.sizes.some((size) => selectedSizes.includes(size))
            ) return false;

            if (
                selectedColors.length > 0 &&
                !product.colors.some((color) => selectedColors.includes(color))
            ) return false;

            if (
                selectedWarmth.length > 0 &&
                !selectedWarmth.includes(attributes.warmth)
            ) return false;

            if (
                selectedWaterproof.length > 0 &&
                !selectedWaterproof.includes(attributes.waterproofness)
            ) return false;

            if (
                selectedBreathability.length > 0 &&
                !selectedBreathability.includes(attributes.breathability)
            ) return false;

            if (selectedPriceRange.length > 0) {
                const price = getPrice(product);

                const matchesPrice = selectedPriceRange.some((label) => {
                    const range = priceRanges.find((item) => item.label === label);
                    return range && price >= range.min && price <= range.max;
                });

                if (!matchesPrice) return false;
            }

            return true;
        });

        // Apply sorting to filtered products.
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => getPrice(a) - getPrice(b));
                break;
            case 'price-high':
                result.sort((a, b) => getPrice(b) - getPrice(a));
                break;
            case 'newest':
                result.sort((a, b) => b.dateAdded - a.dateAdded);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                result.sort((a, b) => Number(b.featured) - Number(a.featured));
        }

        return result;
    }, [
        sortBy,
        selectedCategories,
        selectedSizes,
        selectedColors,
        selectedWarmth,
        selectedWaterproof,
        selectedBreathability,
        selectedPriceRange,
    ]);

    // Calculate pagination.
    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

    // Reset to page one if filters reduce the total page count.
    const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

    const visibleProducts = filteredProducts.slice(
        (safeCurrentPage - 1) * PRODUCTS_PER_PAGE,
        safeCurrentPage * PRODUCTS_PER_PAGE,
    );

    // Desktop dropdown filter definitions.
    const filterItems = [
        {
            id: 'category',
            label: 'CATEGORY',
            selected: selectedCategories,
            options: categories,
            update: setSelectedCategories,
        },
        {
            id: 'size',
            label: 'SIZE',
            selected: selectedSizes,
            options: sizes,
            update: setSelectedSizes,
        },
        {
            id: 'price',
            label: 'PRICE',
            selected: selectedPriceRange,
            options: priceRanges.map((item) => item.label),
            update: setSelectedPriceRange,
        },
        {
            id: 'color',
            label: 'COLOR',
            selected: selectedColors,
            options: colors.map((item) => item.name),
            update: setSelectedColors,
        },
        {
            id: 'warmth',
            label: 'WARMTH',
            selected: selectedWarmth,
            options: warmthOptions,
            update: setSelectedWarmth,
        },
        {
            id: 'waterproof',
            label: 'WATERPROOFNESS',
            selected: selectedWaterproof,
            options: waterproofOptions,
            update: setSelectedWaterproof,
        },
        {
            id: 'breathability',
            label: 'BREATHABILITY',
            selected: selectedBreathability,
            options: breathabilityOptions,
            update: setSelectedBreathability,
        },
    ];

    // Reusable filter checkbox list.
    const renderFilterOptions = (
        filterId: string,
        options: string[],
        selected: string[],
        update: (values: string[]) => void,
    ) => (
        <div className="space-y-1">
            {options.map((option) => {
                const color = colors.find((item) => item.name === option);

                return (
                    <div key={option} className="flex items-center gap-2">
                        {filterId === 'color' && color && (
                            <span
                                className="h-4 w-4 shrink-0 rounded-full border border-neutral-300"
                                style={{ backgroundColor: color.hex }}
                            />
                        )}

                        <div className="flex-1">
                            <FilterCheckbox
                                label={option}
                                checked={selected.includes(option)}
                                onChange={() =>
                                    toggleOption(option, selected, update)
                                }
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );

    return (
        <>
            {/* Browser title. */}
            <Head title="Kids Collection | Timy Sports" />

            {/* Storefront header. */}
            <Header />

            <main className="min-h-screen bg-white px-4 py-12 text-black sm:px-8 lg:px-12">
                <div className="mx-auto max-w-[1440px]">

                    {/* Collection heading. */}
                    <div className="mb-8 border-b border-neutral-200 pb-8">
                        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                            Timy Sports Collection
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                            Kids Collection
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-600">
                            Explore kids’ alpine clothing and outdoor essentials for every adventure
                            designed to move with you on every adventure.
                        </p>
                    </div>

                    {/* Responsive filter toolbar. */}
                    <section className="relative mb-8 border-b border-neutral-200 pb-6">

                        {/* Desktop: all filters in one horizontal row. */}
                        <div className="hidden lg:block">
                            <div className="flex items-center gap-2">

                                {/* Sort dropdown. */}
                                <div className="relative min-w-0 flex-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenFilter(openFilter === 'sort' ? null : 'sort')
                                        }
                                        className={`flex w-full items-center justify-center gap-2 rounded-md px-2 py-5 text-[10px] font-bold tracking-wide transition xl:text-xs ${
                                            openFilter === 'sort'
                                                ? 'bg-black text-white'
                                                : 'bg-neutral-100 hover:bg-neutral-200'
                                        }`}
                                    >
                                        SORT BY
                                        <ChevronDown size={14} />
                                    </button>

                                    {openFilter === 'sort' && (
                                        <div className="absolute top-full left-0 z-40 mt-2 w-64 border border-neutral-200 bg-white p-4 shadow-xl">
                                            {[
                                                ['featured', 'Featured'],
                                                ['newest', 'Newest'],
                                                ['price-low', 'Price: Low to High'],
                                                ['price-high', 'Price: High to Low'],
                                                ['name', 'Name: A to Z'],
                                            ].map(([value, label]) => (
                                                <label key={value} className="flex cursor-pointer items-center gap-3 py-2 text-sm">
                                                    <input
                                                        type="radio"
                                                        name="desktop-sort"
                                                        checked={sortBy === value}
                                                        onChange={() => {
                                                            setSortBy(value);
                                                            setCurrentPage(1);
                                                        }}
                                                        className="accent-black"
                                                    />
                                                    {label}
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Other desktop filter dropdowns. */}
                                {filterItems.map((filter) => (
                                    <div key={filter.id} className="relative min-w-0 flex-1">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenFilter(
                                                    openFilter === filter.id ? null : filter.id,
                                                )
                                            }
                                            className={`flex w-full items-center justify-center gap-1 rounded-md px-2 py-5 text-[9px] font-bold tracking-wide transition xl:gap-2 xl:text-xs ${
                                                openFilter === filter.id
                                                    ? 'bg-black text-white'
                                                    : 'bg-neutral-100 hover:bg-neutral-200'
                                            }`}
                                        >
                                            <span>{filter.label}</span>
                                            <ChevronDown size={13} className="shrink-0" />
                                        </button>

                                        {openFilter === filter.id && (
                                            <div className="absolute top-full left-0 z-40 mt-2 max-h-80 w-64 overflow-y-auto border border-neutral-200 bg-white p-4 shadow-xl">
                                                {renderFilterOptions(
                                                    filter.id,
                                                    filter.options,
                                                    filter.selected,
                                                    filter.update,
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Desktop clear all button. */}
                            <div className="mt-4 flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => {
                                        clearFilters();
                                        setOpenFilter(null);
                                    }}
                                    className="text-xs font-semibold text-neutral-600 underline underline-offset-4 hover:text-black"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        </div>

                        {/* Mobile: one filter button. */}
                        <div className="lg:hidden">
                            <button
                                type="button"
                                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                                className="flex w-full items-center justify-center gap-3 bg-neutral-100 px-5 py-4 text-sm font-semibold tracking-wider"
                            >
                                <SlidersHorizontal size={18} />
                                FILTER & SORT
                                {mobileFiltersOpen ? <X size={18} /> : <ChevronDown size={18} />}
                            </button>

                            {/* Mobile vertical filter panel. */}
                            {mobileFiltersOpen && (
                                <div className="mt-4 space-y-5 border border-neutral-200 p-4">

                                    {/* Mobile sorting. */}
                                    <div>
                                        <p className="mb-3 text-xs font-bold tracking-wider">
                                            SORT BY
                                        </p>

                                        {[
                                            ['featured', 'Featured'],
                                            ['newest', 'Newest'],
                                            ['price-low', 'Price: Low to High'],
                                            ['price-high', 'Price: High to Low'],
                                            ['name', 'Name: A to Z'],
                                        ].map(([value, label]) => (
                                            <label key={value} className="flex cursor-pointer items-center gap-3 py-2 text-sm">
                                                <input
                                                    type="radio"
                                                    name="mobile-sort"
                                                    checked={sortBy === value}
                                                    onChange={() => {
                                                        setSortBy(value);
                                                        setCurrentPage(1);
                                                    }}
                                                    className="accent-black"
                                                />
                                                {label}
                                            </label>
                                        ))}
                                    </div>

                                    {/* Mobile category, size and specification filters. */}
                                    {filterItems
                                        .filter((filter) => filter.id !== 'color' && filter.id !== 'price')
                                        .map((filter) => (
                                            <div key={filter.id} className="border-t border-neutral-200 pt-4">
                                                <p className="mb-3 text-xs font-bold tracking-wider">
                                                    {filter.label}
                                                </p>

                                                {renderFilterOptions(
                                                    filter.id,
                                                    filter.options,
                                                    filter.selected,
                                                    filter.update,
                                                )}
                                            </div>
                                        ))}

                                    {/* Mobile price filter. */}
                                    <div className="border-t border-neutral-200 pt-4">
                                        <p className="mb-3 text-xs font-bold tracking-wider">
                                            PRICE
                                        </p>

                                        {renderFilterOptions(
                                            'price',
                                            priceRanges.map((item) => item.label),
                                            selectedPriceRange,
                                            setSelectedPriceRange,
                                        )}
                                    </div>

                                    {/* Mobile color filter. */}
                                    <div className="border-t border-neutral-200 pt-4">
                                        <p className="mb-3 text-xs font-bold tracking-wider">
                                            COLOR
                                        </p>

                                        {renderFilterOptions(
                                            'color',
                                            colors.map((item) => item.name),
                                            selectedColors,
                                            setSelectedColors,
                                        )}
                                    </div>

                                    {/* Mobile filter actions. */}
                                    <div className="flex gap-3 border-t border-neutral-200 pt-4">
                                        <button
                                            type="button"
                                            onClick={clearFilters}
                                            className="flex-1 border border-neutral-300 py-3 text-xs font-semibold"
                                        >
                                            CLEAR ALL
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setMobileFiltersOpen(false)}
                                            className="flex-1 bg-black py-3 text-xs font-semibold text-white"
                                        >
                                            SHOW {filteredProducts.length} PRODUCTS
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Product count. */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-neutral-600">
                            Showing {visibleProducts.length} of {filteredProducts.length} Products
                        </p>

                        <p className="text-xs text-neutral-500">
                            {selectedColors.length > 0
                                ? `${selectedColors.length} color(s) selected`
                                : 'All available colors'}
                        </p>
                    </div>

                    {/* Product grid. */}
                    {visibleProducts.length > 0 ? (
                        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                            {visibleProducts.map((product) => {
                                const isWishlisted = wishlist.includes(product.id);

                                return (
                                    <article key={product.id} className="group min-w-0">

                                        {/* Product image. */}
                                        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
                                            <Link
                                                href={`/products/${product.slug}`}
                                                className="block h-full w-full"
                                            >
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                            </Link>

                                            {/* Product category badge. */}
                                            <span className="absolute top-3 left-3 bg-white px-3 py-1.5 text-[9px] font-bold tracking-wider text-black uppercase">
                                                {product.category}
                                            </span>

                                            {/* Wishlist button. */}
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

                                        {/* Product details. */}
                                        <div className="pt-4">
                                            <Link href={`/products/${product.slug}`}>
                                                <h2 className="text-sm font-semibold text-neutral-900 transition hover:text-neutral-500 sm:text-base">
                                                    {product.name}
                                                </h2>
                                            </Link>

                                            {/* Available product colors. */}
                                            <div className="mt-2 flex items-center gap-2">
                                                {product.colors.map((colorName) => {
                                                    const color = colors.find(
                                                        (item) => item.name === colorName,
                                                    );

                                                    return (
                                                        <span
                                                            key={colorName}
                                                            title={colorName}
                                                            className="h-3.5 w-3.5 rounded-full border border-neutral-300"
                                                            style={{
                                                                backgroundColor: color?.hex ?? '#ccc',
                                                            }}
                                                        />
                                                    );
                                                })}
                                            </div>

                                            {/* Product pricing in INR. */}
                                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-semibold text-black">
                                                    {formatPrice(getPrice(product))}
                                                </span>

                                                {product.salePrice && (
                                                    <span className="text-xs text-neutral-400 line-through">
                                                        {formatPrice(product.regularPrice)}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Product detail link. */}
                                            <Link
                                                href={`/products/${product.slug}`}
                                                className="mt-4 flex items-center justify-between border-b border-neutral-200 py-3 text-xs font-semibold tracking-wider uppercase transition-colors hover:border-neutral-900"
                                            >
                                                View Product
                                                <ArrowUpRight size={16} />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        /* Empty state when no products match. */
                        <div className="py-20 text-center">
                            <h2 className="text-xl font-semibold text-black">
                                No Products Found
                            </h2>

                            <p className="mt-2 text-sm text-neutral-500">
                                Try changing your filters to see more products.
                            </p>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="mt-6 border-b border-black pb-1 text-sm font-semibold"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}

                    {/* Pagination. */}
                    {totalPages > 1 && (
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                            <button
                                type="button"
                                disabled={safeCurrentPage === 1}
                                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                                className="border border-neutral-200 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                Previous
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1,
                            ).map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() => setCurrentPage(page)}
                                    className={`min-w-10 border px-3 py-2 text-sm ${
                                        safeCurrentPage === page
                                            ? 'border-black bg-black text-white'
                                            : 'border-neutral-200 text-neutral-700 hover:border-black'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                type="button"
                                disabled={safeCurrentPage === totalPages}
                                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                                className="border border-neutral-200 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </main>

            {/* Storefront footer. */}
            <Footer />
        </>
    );
}
