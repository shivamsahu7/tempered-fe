import React, { forwardRef } from 'react';
import { clsx } from 'clsx';

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
    onSearch?: (value: string) => void;
    containerClassName?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
    ({ onSearch, containerClassName, className, ...props }, ref) => {
        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const searchValue = formData.get('search') as string;
            onSearch?.(searchValue);
        };

        return (
            <form onSubmit={handleSubmit} className={clsx('relative w-full', containerClassName)}>
                <div className="relative">
                    {/* Search Icon */}
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                        <svg
                            className="w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </div>

                    {/* Search Input */}
                    <input
                        ref={ref}
                        type="search"
                        name="search"
                        className={clsx(
                            'w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg',
                            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
                            'text-gray-900 placeholder-gray-500',
                            'transition-all duration-200',
                            className
                        )}
                        placeholder="Search for products..."
                        {...props}
                    />
                </div>
            </form>
        );
    }
);

SearchBar.displayName = 'SearchBar';
