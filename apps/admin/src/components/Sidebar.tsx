import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const Sidebar = () => {
    const navigate = useNavigate();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/login');
    };

    const navItems = [
        {
            name: 'Media',
            path: '/media',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2z" />
                </svg>
            ),
        },
        {
            name: 'Media Files',
            path: '/media-files',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                </svg>
            ),
        },
        {
            name: 'Brands',
            path: '/brands',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line>
                </svg>
            ),
        },
        {
            name: 'Categories',
            path: '/categories',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>
                </svg>
            ),
        },
    ];

    return (
        <aside className={`sidebar ${isCollapsed ? 'sidebar--collapsed' : ''}`}>
            {/* Header */}
            <div className="sidebar-header">
                <div className="sidebar-brand">
                    <div className="sidebar-brand-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    {!isCollapsed && <span className="sidebar-brand-text">Tempered</span>}
                </div>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="sidebar-toggle"
                    aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {isCollapsed ? (
                            <path d="M9 18l6-6-6-6" />
                        ) : (
                            <path d="M15 18l-6-6 6-6" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`
                        }
                        title={isCollapsed ? item.name : undefined}
                    >
                        <span className="sidebar-nav-icon">{item.icon}</span>
                        {!isCollapsed && <span className="sidebar-nav-text">{item.name}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="sidebar-footer">
                <button
                    onClick={handleLogout}
                    className="sidebar-logout"
                    title={isCollapsed ? 'Logout' : undefined}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    {!isCollapsed && <span>Logout</span>}
                </button>
            </div>

            {/* Styles */}
            <style>{`
                .sidebar {
                    position: fixed;
                    left: 0;
                    top: 0;
                    height: 100vh;
                    width: 260px;
                    background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
                    border-right: 1px solid rgba(255, 255, 255, 0.08);
                    display: flex;
                    flex-direction: column;
                    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    z-index: 100;
                    box-shadow: 2px 0 12px rgba(0, 0, 0, 0.15);
                }

                .sidebar--collapsed {
                    width: 72px;
                }

                /* Header */
                .sidebar-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 20px 16px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    min-height: 72px;
                }

                .sidebar-brand {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    overflow: hidden;
                }

                .sidebar-brand-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    border-radius: 10px;
                    background: linear-gradient(135deg, #6366f1, #8b5cf6);
                    color: white;
                    flex-shrink: 0;
                }

                .sidebar-brand-text {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #f1f5f9;
                    white-space: nowrap;
                }

                .sidebar-toggle {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 32px;
                    height: 32px;
                    border: none;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 8px;
                    color: #94a3b8;
                    cursor: pointer;
                    transition: all 0.2s;
                    flex-shrink: 0;
                }

                .sidebar-toggle:hover {
                    background: rgba(255, 255, 255, 0.1);
                    color: #cbd5e1;
                }

                .sidebar--collapsed .sidebar-toggle {
                    margin-left: auto;
                    margin-right: auto;
                }

                /* Navigation */
                .sidebar-nav {
                    flex: 1;
                    padding: 16px 12px;
                    overflow-y: auto;
                    overflow-x: hidden;
                }

                .sidebar-nav::-webkit-scrollbar {
                    width: 6px;
                }

                .sidebar-nav::-webkit-scrollbar-track {
                    background: transparent;
                }

                .sidebar-nav::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 3px;
                }

                .sidebar-nav-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 14px;
                    margin-bottom: 4px;
                    border-radius: 10px;
                    color: #94a3b8;
                    text-decoration: none;
                    font-size: 0.95rem;
                    font-weight: 500;
                    transition: all 0.2s;
                    position: relative;
                    overflow: hidden;
                }

                .sidebar-nav-item:hover {
                    background: rgba(255, 255, 255, 0.06);
                    color: #cbd5e1;
                }

                .sidebar-nav-item--active {
                    background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15));
                    color: #a5b4fc;
                    box-shadow: 0 0 0 1px rgba(99, 102, 241, 0.2);
                }

                .sidebar-nav-item--active::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 3px;
                    height: 60%;
                    background: linear-gradient(180deg, #6366f1, #8b5cf6);
                    border-radius: 0 2px 2px 0;
                }

                .sidebar-nav-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .sidebar-nav-text {
                    white-space: nowrap;
                }

                .sidebar--collapsed .sidebar-nav-item {
                    justify-content: center;
                    padding: 12px;
                }

                /* Footer */
                .sidebar-footer {
                    padding: 16px 12px;
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                }

                .sidebar-logout {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    width: 100%;
                    padding: 12px 14px;
                    border: none;
                    border-radius: 10px;
                    background: rgba(239, 68, 68, 0.1);
                    color: #fca5a5;
                    font-size: 0.95rem;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .sidebar-logout:hover {
                    background: rgba(239, 68, 68, 0.15);
                    color: #fecaca;
                }

                .sidebar--collapsed .sidebar-logout {
                    justify-content: center;
                    padding: 12px;
                }

                /* Responsive */
                @media (max-width: 768px) {
                    .sidebar {
                        width: 72px;
                    }
                }
            `}</style>
        </aside>
    );
};
