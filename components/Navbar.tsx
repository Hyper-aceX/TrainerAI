"use client"

import React from 'react'
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

const Navbar = () => {
    const { isSignedIn } = useUser();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white">
            <nav className="w-full px-8 sm:px-12 lg:px-16">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <span className="text-white font-normal text-lg tracking-wide">TRAINERAI</span>
                    </Link>

                    {/* Auth Buttons */}
                    <div className="flex items-center space-x-12">
                        {isSignedIn ? (
                            <>
                                {/* Navigation Links */}
                                <div className="hidden md:flex items-center space-x-12">
                                    <Link 
                                        href="/generate-program" 
                                        className="text-white hover:text-gray-300 transition-colors duration-200 font-light text-sm uppercase tracking-widest"
                                    >
                                        GENERATE PROGRAM
                                    </Link>
                                    <Link 
                                        href="/profile" 
                                        className="text-white hover:text-gray-300 transition-colors duration-200 font-light text-sm uppercase tracking-widest"
                                    >
                                        PROFILE
                                    </Link>
                                </div>
                                <UserButton 
                                    appearance={{
                                        elements: {
                                            avatarBox: "w-8 h-8",
                                            userButtonPopoverCard: "bg-white border border-gray-200 shadow-lg",
                                            userButtonPopoverActions: "bg-white",
                                            userButtonPopoverActionButton: "text-gray-800 hover:text-black hover:bg-gray-100",
                                            userButtonPopoverFooter: "bg-white border-t border-gray-200",
                                            userButtonPopoverActionButtonText: "text-gray-800",
                                            userButtonPopoverActionButtonIcon: "text-gray-600"
                                        }
                                    }}
                                />
                            </>
                        ) : (
                            <>
                                <SignInButton mode="modal">
                                    <button className="text-white hover:text-gray-300 transition-colors duration-200 font-light text-sm uppercase tracking-widest px-6">
                                        SIGN IN
                                    </button>
                                </SignInButton>
                                <SignUpButton mode="modal">
                                    <button className="text-white hover:text-gray-300 transition-colors duration-200 font-light text-sm uppercase tracking-widest px-6">
                                        GET STARTED
                                    </button>
                                </SignUpButton>
                            </>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
