import { Home, ArrowLeft, Search } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const appName = import.meta.env.VITE_APP_NAME || 'Restro360';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-primary to-brand-primary-hover flex flex-col text-white">
      <Helmet>
        <title>404 — Page Not Found · {appName}</title>
      </Helmet>
      {/* Minimal nav */}
      <nav className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto w-full">
        <a href="/" className="flex items-center gap-2 font-bold text-lg text-white">
          <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">🍽️</span>
          </div>
          <span>{appName}</span>
        </a>
        <a
          href="/"
          className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors font-medium"
        >
          <ArrowLeft size={16} />
          Back to Home
        </a>
      </nav>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-md w-full text-center">
          {/* 404 visual */}
          <div className="relative mb-8">
            <div className="text-[120px] font-display font-bold text-brand-accent/10 leading-none select-none">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-brand-accent/10 rounded-2xl flex items-center justify-center">
                <Search size={36} className="text-white" />
              </div>
            </div>
          </div>

          <h1 className="font-display text-3xl font-bold text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-white leading-relaxed mb-8">
            The page you're looking for doesn't exist or has been moved.
            If you're a restaurant customer, please scan the QR code at your table to get started.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-brand-primary text-white font-bold rounded-xl hover:bg-brand-primary-hover focus-visible:bg-brand-primary-hover transition-colors shadow-md"
            >
              <Home size={18} />
              Go to Homepage
            </a>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 border border-brand-border-tint bg-white text-brand-primary font-semibold rounded-xl hover:bg-brand-tint transition-colors"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
          </div>

          {/* Hint for restaurant users */}
          <div className="mt-10 bg-white/90 backdrop-blur-sm rounded-2xl border border-brand-border p-4 shadow-sm">
            <p className="text-xs font-semibold text-brand-text mb-2">📱 Restaurant Customer?</p>
            <p className="text-xs text-brand-sub leading-relaxed">
              Restaurant URLs follow the format:<br />
              <span className="font-mono text-brand-accent">yourdomain.com/restaurant-name/table-id</span><br />
              Please scan the QR code at your table for the correct link.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 text-center">
        <p className="text-xs text-white/80">© {new Date().getFullYear()} {appName}. All rights reserved.</p>
      </footer>
    </div>
  );
}
