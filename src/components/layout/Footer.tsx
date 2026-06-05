import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 text-center" style={{ borderTop: '1px solid rgba(192,132,252,0.15)' }}>
      <p className="text-gray-500 text-sm flex items-center justify-center gap-1">
        Made with <Heart size={14} className="text-red-400 fill-red-400" /> by <span className="text-purple-400 font-medium">Shayan Mehmood</span>
      </p>
      <p className="text-gray-600 text-xs mt-1">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}
