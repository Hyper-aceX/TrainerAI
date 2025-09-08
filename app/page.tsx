import React from 'react'
import Link from 'next/link'
import ScrollAnimations from '@/components/ScrollAnimations'
import Footer from '@/components/Footer'

const HomePage = () => {
  return (
    <div className="bg-black text-white relative overflow-hidden min-h-screen">
      {/* background grid */}
      {/* Background grid lines only (dots removed) */}
  <div className="pointer-events-none absolute inset-0 animate-grid-float" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'linear-gradient(rgba(255,255,255,0.11) 1px, transparent 1px)',
              'linear-gradient(90deg, rgba(255,255,255,0.11) 1px, transparent 1px)'
            ].join(', '),
            backgroundSize: '40px 40px, 40px 40px'
          }}
        />
      </div>
      {/* cyberpunk lines + glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-40 -left-56 w-[1000px] h-[1000px] rotate-[18deg] opacity-[0.07] animate-diag-fast">
          <div className="w-full h-full bg-[repeating-linear-gradient(135deg,transparent_0,transparent_16px,rgba(99,102,241,0.25)_16px,rgba(236,72,153,0.25)_17px)]" />
        </div>
        <div className="absolute top-72 -right-72 w-[1100px] h-[1100px] -rotate-6 opacity-[0.05] animate-diag-slow">
          <div className="w-full h-full bg-[repeating-linear-gradient(115deg,transparent_0,transparent_22px,rgba(236,72,153,0.18)_22px,rgba(99,102,241,0.18)_23px)]" />
        </div>
        {/* vertical rails */}
        <div className="hidden md:block absolute left-[28%] top-0 h-full w-px bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent" />
        <div className="hidden md:block absolute right-[22%] top-0 h-full w-px bg-gradient-to-b from-transparent via-fuchsia-500/15 to-transparent" />
        {/* corner frame lines */}
        <div className="absolute top-0 left-0 w-64 h-64">
          <div className="absolute top-10 left-10 h-px w-48 bg-gradient-to-r from-indigo-400/0 via-indigo-400/60 to-indigo-400/0" />
          <div className="absolute top-10 left-10 w-px h-48 bg-gradient-to-b from-indigo-400/0 via-indigo-400/60 to-indigo-400/0" />
          <div className="absolute top-28 left-10 h-px w-36 bg-gradient-to-r from-fuchsia-400/0 via-fuchsia-400/50 to-fuchsia-400/0" />
        </div>
        <div className="absolute bottom-0 right-0 w-72 h-72">
          <div className="absolute bottom-14 right-14 h-px w-56 bg-gradient-to-l from-fuchsia-500/0 via-fuchsia-500/60 to-fuchsia-500/0" />
          <div className="absolute bottom-14 right-14 w-px h-56 bg-gradient-to-t from-fuchsia-500/0 via-fuchsia-500/60 to-fuchsia-500/0" />
          <div className="absolute bottom-36 right-14 h-px w-44 bg-gradient-to-l from-indigo-400/0 via-indigo-400/50 to-indigo-400/0" />
        </div>
  {/* scanline removed per request */}
        {/* glow orbs (avoid center CTA) */}
        <div className="absolute top-[-120px] left-[-80px] w-[520px] h-[520px] bg-fuchsia-500/10 blur-3xl rounded-full" />
        <div className="absolute top-[15%] right-[-160px] w-[560px] h-[560px] bg-indigo-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[30%] left-[-200px] w-[520px] h-[520px] bg-violet-500/8 blur-3xl rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          
          {/* Main Header */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-wider leading-tight">
            TRANSFORM YOUR BODY
            <br />
            WITH ADVANCED AI
          </h1>
          
          {/* Description */}
          <p className="text-lg sm:text-xl font-light text-gray-300 max-w-2xl mx-auto leading-relaxed tracking-wide">
            Experience the future of fitness with personalized workout programs 
            crafted by artificial intelligence, tailored specifically to your goals, 
            fitness level, and preferences.
          </p>
          
          {/* Stats */}
          <div className="flex flex-col sm:flex-row items-center justify-start sm:justify-start sm:ml-8 lg:ml-3 space-y-4 sm:space-y-0 sm:space-x-15 lg:space-x-26 py-4">
            <div className="text-center">
              <div className="text-2xl font-light tracking-widest">500+</div>
              <div className="text-sm font-light text-gray-400 tracking-widest uppercase">Active Users</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-white"></div>
            <div className="text-center">
              <div className="text-2xl font-light tracking-widest">100%</div>
              <div className="text-sm font-light text-gray-400 tracking-widest uppercase">Personalized</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-white"></div>
            <div className="text-center">
              <div className="text-2xl font-light tracking-widest">AI</div>
              <div className="text-sm font-light text-gray-400 tracking-widest uppercase">Powered</div>
            </div>
          </div>
          
          {/* CTA Button */}
          <div className="pt-8">
            <Link href="/generate-program">
              <button className="bg-white text-black px-12 py-4 font-medium text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors duration-300 border border-white">
                GET STARTED
              </button>
            </Link>
          </div>
          
        </div>
      </section>

      {/* Client-side scroll animations */}
      <ScrollAnimations />
      
      {/* Footer */}
      <div className="relative z-30 mt-16 sm:mt-20 lg:mt-24">
        <Footer />
      </div>
    </div>
  )
}

export default HomePage
