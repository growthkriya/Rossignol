
import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

// Activity cards displayed on the homepage.
const activities = [
    {
        name: 'Ski & Snow',
        subtitle: 'Conquer the mountains',
        href: '/activities/ski-and-snow',
        image: `${import.meta.env.BASE_URL}images/storefront/Activity-ski-snow.jpg`,
    },
    {
        name: 'Hiking & Trekking',
        subtitle: 'Explore the outdoors',
        href: '/activities/hiking-and-trekking',
        image: `${import.meta.env.BASE_URL}images/storefront/Activity-Hiking-Trekking.jpg`,
    },
    {
        name: 'Trail Running',
        subtitle: 'Find your next trail',
        href: '/activities/trail-running',
        image: `${import.meta.env.BASE_URL}images/storefront/Activity-Trail-Running.jpg`,
    },
    {
        name: 'City & Lifestyle',
        subtitle: 'Adventure meets everyday',
        href: '/activities/city-lifestyle',
        image: `${import.meta.env.BASE_URL}images/storefront/Activity-City-Lifestyle.jpg`,
    },
];

export default function ActivitySection() {
    return (
        // Light background matching the homepage hero section.
        <section className="bg-[#F7F7F5] px-4 py-16 text-[#171717] sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-[1440px]">

                {/* Section heading and description */}
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                            Choose Your Adventure
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
                            Explore by Activity
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-6 text-neutral-600">
                        From snowy mountain peaks to everyday adventures, find
                        the right gear for every journey.
                    </p>
                </div>

                {/* Responsive activity card grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {activities.map((activity) => (
                        <Link
                            key={activity.name}
                            href={activity.href}
                            className="group relative block h-[320px] overflow-hidden bg-neutral-200 sm:h-[380px]"
                        >
                            {/* Activity image */}
                            <img
                                src={activity.image}
                                alt={`${activity.name} collection`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Dark image overlay keeps card text readable */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                            {/* Activity title and navigation icon */}
                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                                <div>
                                    <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-white/70 uppercase">
                                        {activity.subtitle}
                                    </p>

                                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                                        {activity.name}
                                    </h3>
                                </div>

                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all group-hover:bg-white group-hover:text-black">
                                    <ArrowUpRight size={20} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
