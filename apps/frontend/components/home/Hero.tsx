'use client';

import { SearchBar } from '@repo/ui';
import { useRouter } from 'next/navigation';

export const Hero = () => {
    const router = useRouter();

    const handleSearch = (searchValue: string) => {
        if (searchValue.trim()) {
            router.push(`/products?search=${encodeURIComponent(searchValue)}`);
        }
    };

    return (
        <section
            className="relative px-4 h-[calc(100vh-4rem)] flex items-center"
            style={{
                backgroundImage: 'url(/images/hero-bg.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        >
            {/* Dark overlay for better text visibility */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content - positioned above overlay */}
            <div className="relative max-w-7xl mx-auto w-full z-10 pb-32">
                <div className="max-w-2xl text-center md:text-left">
                    {/* Heading */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                        Find Your Perfect Device
                    </h1>

                    {/* Subheading */}
                    <p className="text-lg md:text-xl text-white mb-12 drop-shadow-md">
                        Browse through our collection of premium mobiles, tablets, and watches from top brands
                    </p>

                    {/* Search Bar */}
                    <div className="mb-8">
                        <SearchBar
                            onSearch={handleSearch}
                            placeholder="Search for mobiles, tablets, watches..."
                            className="text-lg py-4 shadow-xl"
                        />
                    </div>

                    {/* Quick Links */}

                </div>
            </div>
        </section>
    );
};
