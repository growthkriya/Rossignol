/// <reference types="vite/client" />

declare module '@inertiajs/react' {
    import type { ComponentType } from 'react';

    export const Head: ComponentType<{ title?: string }>;

    export const Link: ComponentType<
        React.AnchorHTMLAttributes<HTMLAnchorElement> & {
            href: string;
        }
    >;
}