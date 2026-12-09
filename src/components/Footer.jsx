import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Sagar Sarkar. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Designed with <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" /> for
            a better web.
          </p>
        </div>
      </div>
    </footer>
  );
}
