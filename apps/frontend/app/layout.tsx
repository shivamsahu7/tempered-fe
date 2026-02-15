import type { Metadata } from 'next';
import { Navbar } from '@/components/layout';
import './globals.css';

export const metadata: Metadata = {
    title: 'Tempered - Premium Electronics Store',
    description: 'Shop the latest mobiles, tablets, and watches from top brands like Apple, Samsung, Vivo, and Oppo',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
            </body>
        </html>
    );
}
