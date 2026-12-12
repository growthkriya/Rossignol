import { Link } from '@inertiajs/react';
import {
    Instagram,
    Facebook,
    Youtube,
    Mail,
    Phone,
    MapPin,
    ArrowUpRight,
} from 'lucide-react';

const shopLinks = [
    { name: 'Men', href: '/men' },
    { name: 'Women', href: '/women' },
    { name: 'Kids', href: '/kids' },
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Gift Ideas', href: '/gift-ideas' },
    { name: 'Sale', href: '/sale' },
];

const activityLinks = [
    { name: 'Ski & Snow', href: '/activities/ski-and-snow' },
    { name: 'Hiking & Trekking', href: '/activities/hiking-and-trekking' },
    { name: 'Trail Running', href: '/activities/trail-running' },
    { name: 'City & Lifestyle', href: '/activities/city-lifestyle' },
];

const supportLinks = [
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Shipping Information', href: '/shipping-policy' },
    { name: 'Returns & Exchanges', href: '/return-policy' },
];

const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
    { name: 'Refund Policy', href: '/refund-policy' },
];

export default function Footer() {
    return (
        <footer className="bg-neutral-950 text-white">
            {/* Main Footer */}
            <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-12">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block">
                            <span className="text-3xl font-black tracking-[0.12em]">
                                ROSSIGNOL
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400">
                            Discover premium outdoor apparel, footwear and equipment at Rossignol
                            Sports. Gear up for your next adventure with quality products
                            designed for every journey.
                        </p>

                        {/* Social Media */}
                        <div className="mt-7 flex items-center gap-5">
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="text-neutral-400 transition hover:text-white"
                            >
                                <Instagram size={21} />
                            </a>

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="text-neutral-400 transition hover:text-white"
                            >
                                <Facebook size={21} />
                            </a>

                            <a
                                href="#"
                                aria-label="YouTube"
                                className="text-neutral-400 transition hover:text-white"
                            >
                                <Youtube size={21} />
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="mb-6 text-xs font-bold tracking-[0.2em] uppercase text-white">
                            Shop
                        </h3>

                        <ul className="space-y-4">
                            {shopLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-400 transition hover:text-white"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Activities */}
                    <div>
                        <h3 className="mb-6 text-xs font-bold tracking-[0.2em] uppercase text-white">
                            Activities
                        </h3>

                        <ul className="space-y-4">
                            {activityLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-400 transition hover:text-white"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h3 className="mb-6 text-xs font-bold tracking-[0.2em] uppercase text-white">
                            Customer Care
                        </h3>

                        <ul className="space-y-4">
                            {supportLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-400 transition hover:text-white"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-9 sm:grid-cols-3">
                    <div className="flex items-center gap-3">
                        <Mail size={19} className="text-neutral-400" />
                        <div>
                            <p className="text-xs text-neutral-500">Email</p>
                            <p className="mt-1 text-sm text-white">
                                Customer Support Email
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Phone size={19} className="text-neutral-400" />
                        <div>
                            <p className="text-xs text-neutral-500">Phone</p>
                            <p className="mt-1 text-sm text-white">
                                Customer Support Number
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <MapPin size={19} className="text-neutral-400" />
                        <div>
                            <p className="text-xs text-neutral-500">Location</p>
                            <p className="mt-1 text-sm text-white">India</p>
                        </div>
                    </div>
                </div>

                {/* Legal Links */}
                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-8">
                    {legalLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xs text-neutral-500 transition hover:text-white"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Bottom Footer */}
                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
                    <p className="text-xs text-neutral-500">
                        © {new Date().getFullYear()} Timy Sports. All rights reserved.
                    </p>

                    <a
                        href="#"
                        className="inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-white"
                    >
                        Back to top
                        <ArrowUpRight size={14} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
