import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white">
      <div className="w-full px-8 sm:px-12 lg:px-16 py-16">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center">
              <span className="text-white font-normal text-xl tracking-wide">TRAINERAI</span>
            </Link>
            <p className="text-sm font-light text-gray-400 leading-relaxed tracking-wide max-w-xs">
              Transform your body with advanced AI-powered fitness programs tailored specifically for you.
            </p>
          </div>

          {/* Platform */}
          <div className="space-y-6">
            <h3 className="text-sm font-light text-white tracking-widest uppercase">Platform</h3>
            <div className="space-y-3">
              <Link href="/generate-program" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Generate Program
              </Link>
              <Link href="/profile" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Profile
              </Link>
              <Link href="/programs" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Programs
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h3 className="text-sm font-light text-white tracking-widest uppercase">Company</h3>
            <div className="space-y-3">
              <Link href="/about" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                About
              </Link>
              <Link href="/contact" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Contact
              </Link>
              <Link href="/careers" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Careers
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-6">
            <h3 className="text-sm font-light text-white tracking-widest uppercase">Legal</h3>
            <div className="space-y-3">
              <Link href="/privacy" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Terms of Service
              </Link>
              <Link href="/cookies" className="block text-sm font-light text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
                Cookie Policy
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0">
            
            {/* Copyright */}
            <div className="text-sm font-light text-gray-400 tracking-wide">
              © 2025 HYPER_ACEX. ALL RIGHTS RESERVED.
            </div>

          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
