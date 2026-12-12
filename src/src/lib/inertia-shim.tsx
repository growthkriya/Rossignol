
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import type { ComponentProps } from 'react';

// Converts existing Inertia Link href into React Router Link to.
type PreviewLinkProps = Omit<ComponentProps<typeof RouterLink>, 'to'> & {
    href: string;
};

export function Link({ href, ...props }: PreviewLinkProps) {
    return <RouterLink to={href} {...props} />;
}

// Replaces Inertia Head and updates the browser tab title.
export function Head({ title }: { title?: string }) {
    useEffect(() => {
        if (title) {
            document.title = title;
        }
    }, [title]);

    return null;
}
