import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Newsletter() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!email.trim()) return;

        // Temporary demo action
        alert('Newsletter form UI ready! Backend connection pending.');
        setEmail('');
    };

    return (
        <section className="bg-neutral-950 px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-[900px] text-center">
                <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-neutral-400 uppercase">
                    Stay Connected
                </p>

                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl text-white">
                    Adventure Starts Here.
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
                    Be the first to discover new collections, outdoor
                    inspiration and latest arrivals from Rossignol.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
                >
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="h-14 flex-1 border border-white/20 bg-white px-5 text-sm text-black outline-none placeholder:text-neutral-500 focus:border-white"
                    />

                    <button
                        type="submit"
                        className="flex h-14 items-center justify-center gap-3 bg-white px-7 text-xs font-bold tracking-wider text-black uppercase transition hover:bg-neutral-200"
                    >
                        Subscribe
                        <ArrowRight size={18} />
                    </button>
                </form>

                <p className="mt-5 text-xs text-neutral-500">
                    By subscribing, you agree to receive email updates.
                </p>
            </div>
        </section>
    );
}
