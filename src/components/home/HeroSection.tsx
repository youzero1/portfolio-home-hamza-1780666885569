import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #c084fc, transparent)' }}></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #38bdf8, transparent)' }}></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4">Welcome to my portfolio</p>
        <h1 className="text-5xl md:text-7xl font-bold text-white font-playfair mb-6">
          Hi, I'm <span className="gradient-text">Shayan</span>
        </h1>
        <p className="text-xl text-gray-300 mb-4 font-light">
          Full Stack Developer &amp; Creative Designer
        </p>
        <p className="text-gray-400 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
          I craft beautiful digital experiences with modern technologies. Passionate about clean code, elegant design, and bringing ideas to life.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/projects"
            className="px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}
          >
            View My Work
          </Link>
          <Link
            to="/contact"
            className="px-8 py-3 rounded-full font-semibold text-purple-300 border border-purple-500 hover:bg-purple-500 hover:text-white transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-purple-400 opacity-60" />
      </div>
    </section>
  );
}
