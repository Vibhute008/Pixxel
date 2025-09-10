"use client";

import React, { useState, useEffect } from "react";
import { LayoutDashboard, Menu, X } from "lucide-react";
import Link from "next/link";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { useStoreUser } from "@/hooks/use-store-user";
import { BarLoader } from "react-spinners";
import { Authenticated, Unauthenticated } from "convex/react";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

export default function Header() {
  const { isLoading } = useStoreUser();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  const [hamburgerOpen, setHamburgerOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setHamburgerOpen(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted || pathname.includes("/editor")) return null;

  const menuLinks = (
    <>
      <Link
        href="#features"
        className="text-white font-medium transition-all duration-300 hover:text-cyan-400 cursor-pointer"
      >
        Features
      </Link>
      <Link
        href="#pricing"
        className="text-white font-medium transition-all duration-300 hover:text-cyan-400 cursor-pointer"
      >
        Pricing
      </Link>
    </>
  );

  return (
    <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full md:w-auto text-nowrap px-4 md:px-0">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-8 py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Name Only */}
        <Link href="/" className="flex items-center mr-8 md:mr-16">
          <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-md">
            Pixxel
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {pathname === "/" && menuLinks}
        </div>

        {/* Auth Buttons for Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Authenticated>
            <Link href="/dashboard">
              <Button variant="glass" className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </Button>
            </Link>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8 rounded-lg border border-white/20",
                  userButtonPopoverCard:
                    "shadow-xl backdrop-blur-md bg-slate-900/90 border border-white/20",
                  userPreviewMainIdentifier: "font-semibold text-white",
                },
              }}
              afterSignOutUrl="/"
            />
          </Authenticated>

          <Unauthenticated>
            <SignInButton>
              <Button variant="glass">Sign In</Button>
            </SignInButton>
            <SignUpButton>
              <Button variant="primary">Get Started</Button>
            </SignUpButton>
          </Unauthenticated>
        </div>

        {/* Mobile UserButton + Hamburger */}
        <div className="flex items-center md:hidden gap-3">
          <Authenticated>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8 rounded-lg border border-white/20",
                  userButtonPopoverCard:
                    "shadow-xl backdrop-blur-md bg-slate-900/90 border border-white/20",
                  userPreviewMainIdentifier: "font-semibold text-white",
                },
              }}
              afterSignOutUrl="/"
            />
          </Authenticated>

          <button
            onClick={() => setHamburgerOpen(!hamburgerOpen)}
            className="text-white focus:outline-none"
          >
            {hamburgerOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Menu */}
      <div
        className={`absolute top-20 right-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 flex flex-col gap-4 z-50 transition-all duration-300 ${
          hamburgerOpen
            ? "opacity-100 visible animate-slide-down"
            : "opacity-0 invisible"
        }`}
      >
        {pathname === "/" && menuLinks}

        <Authenticated>
          <Link href="/dashboard">
            <Button
              variant="glass"
              className="w-full justify-start gap-2"
              onClick={() => setHamburgerOpen(false)}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Button>
          </Link>
        </Authenticated>

        <Unauthenticated>
          <SignInButton>
            <Button
              variant="glass"
              className="w-full justify-center"
              onClick={() => setHamburgerOpen(false)}
            >
              Sign In
            </Button>
          </SignInButton>
          <SignUpButton>
            <Button
              variant="primary"
              className="w-full justify-center"
              onClick={() => setHamburgerOpen(false)}
            >
              Get Started
            </Button>
          </SignUpButton>
        </Unauthenticated>
      </div>

      {isLoading && (
        <div className="fixed bottom-0 left-0 w-full z-40 flex justify-center">
          <BarLoader width={"95%"} color="#06b6d4" />
        </div>
      )}

      <style jsx>{`
        @keyframes slide-down {
          0% {
            transform: translateY(-10px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out forwards;
        }
      `}</style>
    </header>
  );
}
