"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    X,
    Moon,
    Sun,
    Home,
    HelpCircle,
    CreditCard,
    FileText,
    ShieldCheck
} from "lucide-react";

export function Navigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Initialize dark mode
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

        setIsDark(shouldBeDark);
        document.documentElement.classList.toggle("dark", shouldBeDark);
    }, []);

    const toggleDarkMode = () => {
        const newMode = !isDark;
        setIsDark(newMode);
        document.documentElement.classList.toggle("dark", newMode);
        localStorage.setItem("theme", newMode ? "dark" : "light");
    };

    const navLinks = [
        { href: "/", label: "Home", icon: Home },
        { href: "/how-it-works", label: "How it Works", icon: HelpCircle },
        { href: "/pricing", label: "Pricing", icon: CreditCard },
        { href: "/faq", label: "FAQ", icon: FileText },
        { href: "/legal", label: "Legal", icon: ShieldCheck },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
                        ? "bg-background/80 backdrop-blur-xl shadow-lg border-b border-border/50"
                        : "bg-transparent border-transparent"
                    }`}
            >
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex h-20 items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="group flex items-center gap-2">
                            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg transition-transform group-hover:scale-105">
                                <span className="text-2xl font-bold text-white">C</span>
                                <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                                ClipSave
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden items-center gap-1 md:flex">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                const Icon = link.icon;

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="relative px-4 py-2"
                                    >
                                        <span
                                            className={`relative z-10 flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                                }`}
                                        >
                                            <Icon className="h-4 w-4" />
                                            {link.label}
                                        </span>
                                        {isActive && (
                                            <motion.div
                                                layoutId="navbar-indicator"
                                                className="absolute inset-0 z-0 rounded-full bg-primary/10"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}

                            <div className="mx-4 h-6 w-px bg-border" />

                            <button
                                onClick={toggleDarkMode}
                                className="rounded-full bg-secondary/50 p-2 backdrop-blur-sm transition-transform hover:scale-110 hover:bg-secondary"
                                aria-label="Toggle dark mode"
                            >
                                <div className="relative h-5 w-5">
                                    <motion.div
                                        initial={false}
                                        animate={{ scale: isDark ? 0 : 1, rotate: isDark ? 90 : 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute inset-0"
                                    >
                                        <Sun className="h-5 w-5 text-yellow-500" />
                                    </motion.div>
                                    <motion.div
                                        initial={false}
                                        animate={{ scale: isDark ? 1 : 0, rotate: isDark ? 0 : -90 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute inset-0"
                                    >
                                        <Moon className="h-5 w-5 text-blue-500" />
                                    </motion.div>
                                </div>
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="relative z-50 rounded-lg p-2 md:hidden"
                        >
                            <AnimatePresence mode="wait">
                                {isMenuOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ opacity: 0, rotate: -90 }}
                                        animate={{ opacity: 1, rotate: 0 }}
                                        exit={{ opacity: 0, rotate: 90 }}
                                    >
                                        <X className="h-6 w-6" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ opacity: 0, rotate: 90 }}
                                        animate={{ opacity: 1, rotate: 0 }}
                                        exit={{ opacity: 0, rotate: -90 }}
                                    >
                                        <Menu className="h-6 w-6" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
                        >
                            <div className="container mx-auto px-4 py-6">
                                <div className="flex flex-col gap-2">
                                    {navLinks.map((link, i) => {
                                        const Icon = link.icon;
                                        return (
                                            <motion.div
                                                key={link.href}
                                                initial={{ x: -20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                transition={{ delay: i * 0.1 }}
                                            >
                                                <Link
                                                    href={link.href}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors ${pathname === link.href
                                                            ? "bg-primary/10 text-primary"
                                                            : "text-foreground hover:bg-secondary"
                                                        }`}
                                                >
                                                    <Icon className="h-5 w-5" />
                                                    {link.label}
                                                </Link>
                                            </motion.div>
                                        );
                                    })}

                                    <motion.div
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: navLinks.length * 0.1 }}
                                        className="mt-4 pt-4 border-t border-border"
                                    >
                                        <button
                                            onClick={toggleDarkMode}
                                            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-base font-medium text-foreground hover:bg-secondary"
                                        >
                                            {isDark ? (
                                                <>
                                                    <Sun className="h-5 w-5 text-yellow-500" />
                                                    Light Mode
                                                </>
                                            ) : (
                                                <>
                                                    <Moon className="h-5 w-5 text-blue-500" />
                                                    Dark Mode
                                                </>
                                            )}
                                        </button>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
            {/* Spacer to prevent content from jumping when nav becomes fixed */}
            <div className="h-20" />
        </>
    );
}
