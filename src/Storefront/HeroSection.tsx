
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
    return (
        // Main hero section with a very subtle off-white background.
        <section className="relative overflow-hidden bg-[#F7F7F5] text-[#171717]">

            {/* Soft background gradient for a premium look. */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F7F7F5] via-[#F7F7F5]/95 to-transparent" />

            <div className="relative mx-auto grid min-h-[560px] max-w-[1440px] items-center gap-10 px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-2 lg:px-16">

                {/* Left Content */}
                <div className="relative z-10 max-w-xl">

                    <p className="mb-5 text-xs font-semibold tracking-[0.35em] text-neutral-500 uppercase">
                        Explore Beyond Limits
                    </p>

                    <h1 className="text-4xl leading-tight font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
                        Adventure Begins
                        <span className="block text-[#85827B]">
                            Beyond Limits.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-md text-sm leading-7 text-neutral-600 sm:text-base">
                        Discover premium outdoor clothing, footwear and
                        accessories designed to take you further.
                    </p>

                    {/* Hero action buttons */}
                    <div className="mt-9 flex flex-wrap gap-4">

                        <Link
                            href="/new-arrivals"
                            className="inline-flex items-center gap-3 bg-[#202020] px-7 py-4 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-neutral-700"
                        >
                            Explore Collection
                            <ArrowRight size={17} />
                        </Link>

                        <Link
                            href="/activities"
                            className="inline-flex items-center gap-3 border border-neutral-400 px-7 py-4 text-xs font-bold tracking-wider text-neutral-800 uppercase transition hover:border-[#202020] hover:bg-[#202020] hover:text-white"
                        >
                            Shop Activities
                        </Link>

                    </div>
                </div>

                {/* Right Side: Alpine skiing image */}
                <div className="relative h-[280px] overflow-hidden rounded-sm sm:h-[380px] lg:h-[430px]">

                    {/* Existing storefront image from public/images/storefront */}
                    <img
                        src={`${import.meta.env.BASE_URL}images/storefront/Activity-ski-snow.jpg`}
                        alt="Alpine skiing adventure in the mountains"
                        className="h-full w-full object-cover object-center"
                    />

                    {/* Subtle image overlay to blend with the hero background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#F7F7F5]/20 via-transparent to-black/10" />

                </div>

            </div>
        </section>
    );
}
