import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, API_ENDPOINTS } from '@repo/utils';

export const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    // Redirect if already logged in
    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            navigate('/dashboard', { replace: true });
        }
    }, [navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.ADMIN_AUTH_LOGIN}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: '*/*',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Invalid email or password');
            }

            // Extract token from authorization header
            const authHeader = response.headers.get('authorization');
            if (authHeader) {
                // Token comes as "Bearer {token}", so we need to strip the "Bearer " prefix
                const token = authHeader.startsWith('Bearer ')
                    ? authHeader.substring(7)
                    : authHeader;
                localStorage.setItem('adminToken', token);
            } else {
                throw new Error('No authorization token received');
            }

            navigate('/dashboard');
        } catch (err: unknown) {
            const message =
                err instanceof Error ? err.message : 'Something went wrong. Please try again.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            {/* Animated background orbs */}
            <div className="login-bg-orbs" aria-hidden="true">
                <div className="login-orb login-orb-1" />
                <div className="login-orb login-orb-2" />
                <div className="login-orb login-orb-3" />
                <div className="login-orb login-orb-4" />
            </div>

            {/* Login Card */}
            <div className="login-card">
                {/* Logo / Brand Icon */}
                <div className="login-logo">
                    <div className="login-logo-icon">
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <span className="login-brand-name">Tempered</span>
                </div>

                {/* Header */}
                <div className="login-header">
                    <h1 className="login-title">Welcome back</h1>
                    <p className="login-subtitle">Sign in to the admin dashboard</p>
                </div>

                {/* Form */}
                {error && (
                    <div className="login-error" role="alert">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="15" y1="9" x2="9" y2="15" />
                            <line x1="9" y1="9" x2="15" y2="15" />
                        </svg>
                        <span>{error}</span>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="login-form">
                    {/* Email */}
                    <div className="login-field">
                        <label htmlFor="login-email" className="login-label">
                            Email
                        </label>
                        <div className="login-input-wrapper">
                            <span className="login-input-icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </span>
                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@tempered.com"
                                className="login-input"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="login-field">
                        <label htmlFor="login-password" className="login-label">
                            Password
                        </label>
                        <div className="login-input-wrapper">
                            <span className="login-input-icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </span>
                            <input
                                id="login-password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="login-input login-input--password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="login-toggle-password"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                        <line x1="1" y1="1" x2="23" y2="23" />
                                    </svg>
                                ) : (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Remember + Forgot */}
                    <div className="login-extras">
                        <label className="login-remember">
                            <input type="checkbox" className="login-checkbox" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="login-forgot">
                            Forgot password?
                        </a>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="login-submit"
                    >
                        {loading ? (
                            <span className="login-spinner-wrap">
                                <svg className="login-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <circle className="login-spinner-track" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="login-spinner-head" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Signing in…
                            </span>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>
            </div>

            {/* ─── Scoped styles ─── */}
            <style>{`
                /* ============================================
                   Full-screen login page
                   ============================================ */
                .login-page {
                    position: fixed;
                    inset: 0;
                    width: 100vw;
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
                    overflow: hidden;
                    font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
                }

                /* ─── Animated background orbs ─── */
                .login-bg-orbs {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    z-index: 0;
                }
                .login-orb {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    opacity: 0.45;
                    will-change: transform;
                }
                .login-orb-1 {
                    width: 420px; height: 420px;
                    background: #6366f1;
                    top: -10%; left: -8%;
                    animation: loginFloat 8s ease-in-out infinite;
                }
                .login-orb-2 {
                    width: 350px; height: 350px;
                    background: #a78bfa;
                    top: 60%; right: -6%;
                    animation: loginFloat 10s ease-in-out infinite reverse;
                }
                .login-orb-3 {
                    width: 300px; height: 300px;
                    background: #818cf8;
                    bottom: -12%; left: 40%;
                    animation: loginFloat 12s ease-in-out infinite 2s;
                }
                .login-orb-4 {
                    width: 200px; height: 200px;
                    background: #c084fc;
                    top: 30%; left: 60%;
                    animation: loginFloat 9s ease-in-out infinite 1s;
                }
                @keyframes loginFloat {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33%      { transform: translate(40px, -50px) scale(1.08); }
                    66%      { transform: translate(-30px, 30px) scale(0.94); }
                }

                /* ─── Glass card ─── */
                .login-card {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 440px;
                    margin: 0 20px;
                    padding: 48px 40px 40px;
                    background: rgba(255, 255, 255, 0.07);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    backdrop-filter: blur(24px);
                    -webkit-backdrop-filter: blur(24px);
                    border-radius: 24px;
                    box-shadow:
                        0 8px 32px rgba(0, 0, 0, 0.35),
                        inset 0 1px 0 rgba(255, 255, 255, 0.08);
                    animation: loginCardIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                @keyframes loginCardIn {
                    from { opacity: 0; transform: translateY(32px) scale(0.96); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }

                /* ─── Logo ─── */
                .login-logo {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    margin-bottom: 32px;
                }
                .login-logo-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    background: linear-gradient(135deg, #6366f1, #a78bfa);
                    color: #fff;
                    box-shadow: 0 4px 14px rgba(99, 102, 241, 0.45);
                }
                .login-brand-name {
                    font-size: 1.5rem;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                /* ─── Header ─── */
                .login-header {
                    text-align: center;
                    margin-bottom: 32px;
                }
                .login-title {
                    font-size: 1.65rem;
                    font-weight: 700;
                    color: #f1f5f9;
                    margin: 0 0 6px;
                    line-height: 1.2;
                }
                .login-subtitle {
                    font-size: 0.95rem;
                    color: rgba(203, 213, 225, 0.7);
                    margin: 0;
                }

                /* ─── Form ─── */
                .login-form {
                    display: flex;
                    flex-direction: column;
                    gap: 22px;
                }

                /* ─── Field ─── */
                .login-field {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }
                .login-label {
                    font-size: 0.82rem;
                    font-weight: 600;
                    color: #cbd5e1;
                    letter-spacing: 0.03em;
                    text-transform: uppercase;
                }

                /* ─── Input wrapper ─── */
                .login-input-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                }
                .login-input-icon {
                    position: absolute;
                    left: 14px;
                    display: flex;
                    color: rgba(148, 163, 184, 0.6);
                    pointer-events: none;
                    transition: color 0.2s;
                }
                .login-input-wrapper:focus-within .login-input-icon {
                    color: #818cf8;
                }
                .login-input {
                    width: 100%;
                    padding: 14px 14px 14px 44px;
                    font-size: 0.95rem;
                    color: #f1f5f9;
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 14px;
                    outline: none;
                    transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
                    font-family: inherit;
                    box-sizing: border-box;
                }
                .login-input::placeholder {
                    color: rgba(148, 163, 184, 0.45);
                }
                .login-input:focus {
                    border-color: #818cf8;
                    box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.18);
                    background: rgba(255, 255, 255, 0.08);
                }
                .login-input--password {
                    padding-right: 48px;
                }

                /* ─── Password toggle ─── */
                .login-toggle-password {
                    position: absolute;
                    right: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 32px;
                    height: 32px;
                    background: none;
                    border: none;
                    border-radius: 8px;
                    color: rgba(148, 163, 184, 0.6);
                    cursor: pointer;
                    padding: 0;
                    transition: color 0.2s, background 0.2s;
                }
                .login-toggle-password:hover {
                    color: #a5b4fc;
                    background: rgba(255, 255, 255, 0.06);
                }

                /* ─── Extras row ─── */
                .login-extras {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                .login-remember {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.85rem;
                    color: #94a3b8;
                    cursor: pointer;
                    transition: color 0.2s;
                }
                .login-remember:hover {
                    color: #cbd5e1;
                }
                .login-checkbox {
                    width: 16px;
                    height: 16px;
                    accent-color: #6366f1;
                    cursor: pointer;
                    border-radius: 4px;
                }
                .login-forgot {
                    font-size: 0.85rem;
                    font-weight: 500;
                    color: #818cf8;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                .login-forgot:hover {
                    color: #a5b4fc;
                }

                /* ─── Submit button ─── */
                .login-submit {
                    width: 100%;
                    padding: 15px;
                    font-size: 0.95rem;
                    font-weight: 600;
                    font-family: inherit;
                    color: #fff;
                    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                    border: none;
                    border-radius: 14px;
                    cursor: pointer;
                    transition: transform 0.15s, box-shadow 0.25s, opacity 0.2s;
                    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
                    letter-spacing: 0.01em;
                }
                .login-submit:hover:not(:disabled) {
                    transform: translateY(-1px);
                    box-shadow: 0 6px 28px rgba(99, 102, 241, 0.55);
                }
                .login-submit:active:not(:disabled) {
                    transform: translateY(0);
                }
                .login-submit:disabled {
                    opacity: 0.65;
                    cursor: not-allowed;
                }

                /* ─── Error message ─── */
                .login-error {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 16px;
                    background: rgba(239, 68, 68, 0.12);
                    border: 1px solid rgba(239, 68, 68, 0.25);
                    border-radius: 12px;
                    color: #fca5a5;
                    font-size: 0.88rem;
                    font-weight: 500;
                    animation: loginShake 0.4s ease-in-out;
                }
                @keyframes loginShake {
                    0%, 100% { transform: translateX(0); }
                    20%      { transform: translateX(-6px); }
                    40%      { transform: translateX(6px); }
                    60%      { transform: translateX(-4px); }
                    80%      { transform: translateX(4px); }
                }

                /* ─── Spinner ─── */
                .login-spinner-wrap {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                }
                .login-spinner {
                    animation: loginSpin 0.7s linear infinite;
                }
                .login-spinner-track {
                    opacity: 0.25;
                }
                .login-spinner-head {
                    opacity: 0.85;
                }
                @keyframes loginSpin {
                    to { transform: rotate(360deg); }
                }

                /* ─── Responsive ─── */
                @media (max-width: 480px) {
                    .login-card {
                        padding: 36px 24px 32px;
                        border-radius: 20px;
                    }
                    .login-title {
                        font-size: 1.4rem;
                    }
                }
            `}</style>
        </div>
    );
};
