'use client';

import { useState } from 'react';
import { Logo, Dropdown } from '@repo/ui';
import { CATEGORIES, BRANDS } from '@/lib/data';

export const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const [brandsOpen, setBrandsOpen] = useState(false);

    const handleCategorySelect = (item: { label: string; value: string }) => {
        console.log('Category selected:', item);
        setMobileMenuOpen(false);
    };

    const handleBrandSelect = (item: { label: string; value: string }) => {
        console.log('Brand selected:', item);
        setMobileMenuOpen(false);
    };

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Logo name="Tempered" href="/" />
                    </div>

                    {/* Desktop Navigation Menu */}
                    <div className="hidden md:flex items-center space-x-4">
                        {/* Categories Dropdown */}
                        <Dropdown
                            label="Categories"
                            items={CATEGORIES}
                            onSelect={handleCategorySelect}
                        />

                        {/* Brands Dropdown */}
                        <Dropdown
                            label="Brands"
                            items={BRANDS}
                            onSelect={handleBrandSelect}
                        />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                            aria-label="Menu"
                        >
                            {mobileMenuOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white">
                    <div className="px-4 py-2">
                        {/* Categories Accordion */}
                        <div className="border-b border-gray-100">
                            <button
                                onClick={() => {
                                    setCategoriesOpen(!categoriesOpen);
                                    setBrandsOpen(false);
                                }}
                                className="w-full flex items-center justify-between py-3 text-left font-bold text-gray-900 hover:text-primary-600 transition-colors"
                            >
                                <span>Categories</span>
                                <svg
                                    className={`w-5 h-5 transition-transform duration-200 ${categoriesOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Categories List */}
                            {categoriesOpen && (
                                <div className="pb-3 space-y-1">
                                    {CATEGORIES.map((category) => (
                                        <a
                                            key={category.value}
                                            href={category.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-primary-50 hover:text-primary-700 rounded-lg transition-colors font-medium"
                                        >
                                            {category.icon && (
                                                <span className="text-gray-400">{category.icon}</span>
                                            )}
                                            <span>{category.label}</span>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Brands Accordion */}
                        <div>
                            <button
                                onClick={() => {
                                    setBrandsOpen(!brandsOpen);
                                    setCategoriesOpen(false);
                                }}
                                className="w-full flex items-center justify-between py-3 text-left font-bold text-gray-900 hover:text-primary-600 transition-colors"
                            >
                                <span>Brands</span>
                                <svg
                                    className={`w-5 h-5 transition-transform duration-200 ${brandsOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Brands List */}
                            {brandsOpen && (
                                <div className="pb-3 space-y-1">
                                    {BRANDS.map((brand) => (
                                        <a
                                            key={brand.value}
                                            href={brand.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-primary-50 hover:text-primary-700 rounded-lg transition-colors font-medium"
                                        >
                                            {brand.icon && (
                                                <span className="text-gray-400">{brand.icon}</span>
                                            )}
                                            <span>{brand.label}</span>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};
