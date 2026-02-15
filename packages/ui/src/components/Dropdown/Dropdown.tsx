import React, { useState, useRef, useEffect } from 'react';
import { clsx } from 'clsx';

export interface DropdownItem {
    label: string;
    value: string;
    href?: string;
    icon?: React.ReactNode;
}

export interface DropdownProps {
    label: string;
    items: DropdownItem[];
    onSelect?: (item: DropdownItem) => void;
    className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({ label, items, onSelect, className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleMouseEnter = () => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
            closeTimeoutRef.current = null;
        }
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        // Add a small delay before closing to allow smooth mouse movement
        closeTimeoutRef.current = setTimeout(() => {
            setIsOpen(false);
        }, 150);
    };

    useEffect(() => {
        return () => {
            if (closeTimeoutRef.current) {
                clearTimeout(closeTimeoutRef.current);
            }
        };
    }, []);

    const handleItemClick = (item: DropdownItem) => {
        onSelect?.(item);
        setIsOpen(false);
    };

    return (
        <div
            ref={dropdownRef}
            className={clsx('relative', className)}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Dropdown Button */}
            <button
                className={clsx(
                    'flex items-center gap-2 px-4 py-2 relative',
                    'text-gray-900 font-bold',
                    'transition-all duration-200'
                )}
            >
                {label}
                <svg
                    className={clsx('w-4 h-4 transition-transform duration-200', isOpen && 'rotate-180')}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>

                {/* Animated bottom border line */}
                <span
                    className={clsx(
                        'absolute bottom-0 left-0 h-0.5 bg-primary-600',
                        'transition-all duration-300 ease-out',
                        isOpen ? 'w-full' : 'w-0'
                    )}
                    style={{ transformOrigin: 'left' }}
                />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div
                    className={clsx(
                        'absolute top-full left-0 mt-1 min-w-[220px]',
                        'bg-white rounded-xl shadow-2xl border border-gray-100',
                        'py-3 z-50',
                        'animate-in fade-in slide-in-from-top-2 duration-200'
                    )}
                >
                    {items.map((item, index) => (
                        <a
                            key={item.value}
                            href={item.href || '#'}
                            onClick={(e) => {
                                if (!item.href) e.preventDefault();
                                handleItemClick(item);
                            }}
                            className={clsx(
                                'flex items-center gap-3 px-5 py-3 text-gray-900',
                                'hover:bg-primary-50 hover:text-primary-700',
                                'transition-all duration-150',
                                'font-semibold text-[15px]',
                                'border-l-3 border-transparent hover:border-primary-600',
                                index !== items.length - 1 && 'border-b border-gray-50'
                            )}
                        >
                            {item.icon && (
                                <span className="text-gray-400 group-hover:text-primary-600 flex-shrink-0">
                                    {item.icon}
                                </span>
                            )}
                            <span className="flex-1">{item.label}</span>
                            <svg
                                className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
};
