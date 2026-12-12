import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Menu, X, UserRound, ShoppingBag, ChevronDown } from 'lucide-react';

const navigation = [
    {
        name: 'Men',
        href: '/men',
        categories: ['Jackets', 'Bottoms', 'Layers', 'Footwear', 'Accessories'],
    },
    {
        name: 'Women',
        href: '/women',
        categories: ['Jackets', 'Bottoms', 'Layers', 'Footwear', 'Accessories'],
    },
    {
        name: 'Kids',
        href: '/kids',
        categories: ['Jackets', 'Bottoms', 'Layers', 'Footwear', 'Accessories'],
    },
    {
        name: 'Activities',
        href: '/activities',
        categories: [
            'Ski & Snow',
            'Hiking & Trekking',
            'Trail Running',
            'City & Lifestyle',
        ],
    },
];

const extraLinks = [
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Gift Ideas', href: '/gift-ideas' },
    { name: 'Sale', href: '/sale' },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(
        null,
    );

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setOpenMobileSubmenu(null);
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-black text-white shadow-sm">
            {/* Announcement Bar */}
            <div className="bg-neutral-900 px-4 py-2 text-center text-xs tracking-wide text-white sm:text-sm">
                Discover Your Next Adventure with Rossignol's Premium Outdoor
                Gear
            </div>

            {/* Main Header */}
            <div className="border-b border-neutral-800">
                <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="flex h-10 w-10 items-center justify-center lg:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? (
                            <X size={25} strokeWidth={1.6} />
                        ) : (
                            <Menu size={25} strokeWidth={1.6} />
                        )}
                    </button>

                    {/* Brand Logo */}
                    <Link
                        href="/"
                        onClick={closeMobileMenu}
                        className="flex flex-col items-center leading-none"
                    >
                        <span className="text-2xl font-black tracking-[0.12em] sm:text-3xl">
                            ROSSIGNOL
                        </span>
                        <span className="mt-1 text-[9px] tracking-[0.35em] text-neutral-500">
                            EXPLORE BEYOND LIMITS
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden h-full items-center gap-7 lg:flex xl:gap-9">
                        {navigation.map((item) => (
                            <div
                                key={item.name}
                                className="group flex h-full items-center"
                            >
                                <Link
                                    href={item.href}
                                    className="flex h-full items-center gap-1 text-[13px] font-semibold tracking-wide uppercase transition-colors hover:text-neutral-500"
                                >
                                    {item.name}
                                    <ChevronDown
                                        size={14}
                                        className="transition-transform group-hover:rotate-180"
                                    />
                                </Link>

                                {/* Mega Menu */}
                                <div className="invisible absolute top-full left-0 w-full border-t border-neutral-100 bg-white text-neutral-900 opacity-0 shadow-xl transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                                    <div className="mx-auto grid max-w-[1440px] grid-cols-3 gap-12 px-12 py-10">
                                        <div className="col-span-1">
                                            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
                                                Explore {item.name}
                                            </p>

                                            <h3 className="max-w-xs text-3xl leading-tight font-semibold">
                                                Find Your Perfect Adventure
                                            </h3>

                                            <Link
                                                href={item.href}
                                                className="mt-6 inline-block border-b border-neutral-900 pb-1 text-sm font-semibold"
                                            >
                                                Shop All {item.name}
                                            </Link>
                                        </div>

                                        <div className="col-span-2 grid grid-cols-2 gap-x-10 gap-y-5">
                                            {item.categories.map((category) => (
                                                <Link
                                                    key={category}
                                                    href={`${item.href}/${category.toLowerCase().replaceAll(' ', '-').replaceAll('&', 'and')}`}
                                                    className="border-b border-neutral-100 py-3 text-sm font-medium transition-colors hover:border-neutral-900 hover:text-neutral-500"
                                                >
                                                    {category}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {extraLinks.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`text-[13px] font-semibold tracking-wide uppercase transition-colors hover:text-neutral-500 ${item.name === 'Sale' ? 'text-red-600' : ''
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Header Actions */}
                    <div className="flex items-center gap-3 sm:gap-5">
                        <Link
                            href="/login"
                            aria-label="My Account"
                            className="hidden sm:flex"
                        >
                            <UserRound size={22} strokeWidth={1.6} />
                        </Link>

                        <Link
                            href="/cart"
                            aria-label="Shopping Bag"
                            className="relative"
                        >
                            <ShoppingBag size={23} strokeWidth={1.6} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="absolute top-full left-0 max-h-[calc(100vh-105px)] w-full overflow-y-auto border-t border-neutral-200 bg-white shadow-xl lg:hidden">
                    <nav className="px-5 py-4">
                        {navigation.map((item) => (
                            <div
                                key={item.name}
                                className="border-b border-neutral-200"
                            >
                                <div className="flex items-center justify-between py-4">
                                    <Link
                                        href={item.href}
                                        onClick={closeMobileMenu}
                                        className="text-sm font-semibold tracking-wide uppercase"
                                    >
                                        {item.name}
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenMobileSubmenu(
                                                openMobileSubmenu === item.name
                                                    ? null
                                                    : item.name,
                                            )
                                        }
                                        aria-label={`Toggle ${item.name} categories`}
                                        aria-expanded={
                                            openMobileSubmenu === item.name
                                        }
                                        className="p-2"
                                    >
                                        <ChevronDown
                                            size={19}
                                            className={`transition-transform ${openMobileSubmenu === item.name
                                                    ? 'rotate-180'
                                                    : ''
                                                }`}
                                        />
                                    </button>
                                </div>

                                {openMobileSubmenu === item.name && (
                                    <div className="grid grid-cols-2 gap-4 pb-5 pl-3">
                                        {item.categories.map((category) => (
                                            <Link
                                                key={category}
                                                href={`${item.href}/${category.toLowerCase().replaceAll(' ', '-').replaceAll('&', 'and')}`}
                                                onClick={closeMobileMenu}
                                                className="text-sm text-neutral-600 hover:text-black"
                                            >
                                                {category}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {extraLinks.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={closeMobileMenu}
                                className={`block border-b border-neutral-200 py-4 text-sm font-semibold tracking-wide uppercase ${item.name === 'Sale' ? 'text-red-600' : ''
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <Link
                            href="/login"
                            onClick={closeMobileMenu}
                            className="mt-5 flex items-center gap-3 py-3 text-sm font-medium"
                        >
                            <UserRound size={19} />
                            My Account
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
