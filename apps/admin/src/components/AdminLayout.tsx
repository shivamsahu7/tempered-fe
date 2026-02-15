import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface AdminLayoutProps {
    children: ReactNode;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
    return (
        <div className="admin-layout">
            <Sidebar />
            <main className="admin-main">
                {children}
            </main>

            <style>{`
                .admin-layout {
                    display: flex;
                    min-height: 100vh;
                    background: #f8fafc;
                }

                .admin-main {
                    flex: 1;
                    margin-left: 260px;
                    transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    overflow-x: hidden;
                }

                @media (max-width: 768px) {
                    .admin-main {
                        margin-left: 72px;
                    }
                }
            `}</style>
        </div>
    );
};
