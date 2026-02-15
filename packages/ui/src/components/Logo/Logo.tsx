import React from 'react';
import { clsx } from 'clsx';

export interface LogoProps {
    name?: string;
    href?: string;
    className?: string;
}

export const Logo: React.FC<LogoProps> = ({
    name = 'Tempered',
    href = '/',
    className
}) => {
    return (
        <a
            href={href}
            className={clsx(
                'text-2xl font-bold',
                'bg-gradient-to-r from-primary-600 to-primary-800',
                'bg-clip-text text-transparent',
                'hover:from-primary-700 hover:to-primary-900',
                'transition-all duration-200',
                className
            )}
        >
            {name}
        </a>
    );
};
