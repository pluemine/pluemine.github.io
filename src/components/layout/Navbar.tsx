"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ScrollProgress } from "./ScrollProgress";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { AnimatePresence, motion, type Variants, useReducedMotion } from "framer-motion";

const menuItems = [
  { key: "hero", label: "Home", href: "/#hero" },
  { key: "profile", label: "Profile", href: "/#profile" },
  { key: "experience", label: "Experience", href: "/#experience" },
  { key: "projects", label: "Projects", href: "/#projects" },
  { key: "certificates", label: "Certificates", href: "/#certificates" },
  { key: "blog", label: "Blog", href: "/#blog" },
  { key: "contact", label: "Contact", href: "/#contact" },
];

const mobileMenuVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.18, staggerChildren: 0.045, delayChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.16 } },
} satisfies Variants;

const mobilePanelVariants = {
  hidden: { y: -18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 340, damping: 32, mass: 0.8 },
  },
  exit: {
    y: -12,
    opacity: 0,
    transition: { duration: 0.16 },
  },
} satisfies Variants;

const mobileItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" },
  },
  exit: { opacity: 0, y: 8, transition: { duration: 0.12 } },
} satisfies Variants;

export const AppNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = previousOverflow;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <>
      <motion.header
        animate={{ height: scrolled ? 64 : 88 }}
        initial={false}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 360, damping: 34, mass: 0.8 }
        }
        className={cn(
          "fixed top-0 left-0 z-[100] w-full transition-[background-color,box-shadow] duration-300 ease-out will-change-[height]",
          scrolled || isMenuOpen
            ? "bg-canvas shadow-premium"
            : "bg-transparent shadow-none",
        )}
      >
        <div className="container mx-auto h-full px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 py-2 shrink-0">
            <span className="font-sans text-h3">
              PM/
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-8">
            <nav className="flex items-center gap-0.5 xl:gap-1">
              {menuItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "px-3 xl:px-4 py-2 rounded-full relative group/nav transition-colors",
                    "text-ink-muted hover:text-ink",
                  )}
                >
                  <span className="relative text-label z-10">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>
            <ThemeToggle />
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center">
            <Button
              isIconOnly
              size="md"
              variant="outline"
              onPress={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-[110]"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={18} className="text-ink" />
              ) : (
                <Menu size={18} className="text-ink" />
              )}
            </Button>
          </div>
        </div>
      </motion.header>

      <ScrollProgress />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] lg:hidden"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="absolute inset-0 bg-canvas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            />
            <motion.nav
              className="relative flex h-full flex-col justify-center gap-8 px-8 pt-24 pb-10 sm:px-12"
              variants={mobilePanelVariants}
            >
              <div className="flex flex-col items-start gap-6">
                {menuItems.map((item, index) => (
                  <motion.div key={item.key} variants={mobileItemVariants}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "text-h3 flex items-center gap-4 group",
                        "text-ink-muted hover:text-ink",
                      )}
                    >
                      <span className="opacity-30 text-ui text-ink-secondary translate-y-1">
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                variants={mobileItemVariants}
                className="mt-2 w-full max-w-sm border-t border-line pt-6"
              >
                <ThemeToggle variant="segmented" />
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
