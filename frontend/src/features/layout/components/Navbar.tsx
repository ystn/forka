"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { RestaurantLayoutConfig } from "../types";

interface NavbarProps {
  restaurantConfig: RestaurantLayoutConfig;
}

const socialIcons = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  phone: Phone,
  tiktok: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.01z" />
    </svg>
  ),
};

export default function Navbar({ restaurantConfig }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-slide announcements
  useEffect(() => {
    if (restaurantConfig.announcement?.isActive && isAnnouncementVisible) {
      const announcements = [
        restaurantConfig.announcement.text,
        "Livraison gratuite dès 25€ de commande ! 🚚",
        "Nouveau menu du chef disponible maintenant ! 👨‍🍳",
      ];

      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % announcements.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [restaurantConfig.announcement, isAnnouncementVisible]);

  const announcements = restaurantConfig.announcement?.isActive
    ? [
        restaurantConfig.announcement.text,
        "Livraison gratuite dès 25€ de commande ! 🚚",
        "Nouveau menu du chef disponible maintenant ! 👨‍🍳",
      ]
    : [];

  return (
    <header className="sticky top-0 z-50">
      {/* Level 1: Social Media & Announcement */}
      <AnimatePresence>
        {(restaurantConfig.socialMedia.length > 0 ||
          (restaurantConfig.announcement?.isActive &&
            isAnnouncementVisible)) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden"
            style={{ backgroundColor: restaurantConfig.primaryColor }}
          >
            {/* Sliding Announcement */}
            {restaurantConfig.announcement?.isActive &&
              isAnnouncementVisible && (
                <div className="relative py-2 px-4">
                  <div className="container mx-auto">
                    <div className="flex justify-center items-center text-white text-sm font-medium relative">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={currentSlide}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className="text-center"
                        >
                          {announcements[currentSlide]}
                        </motion.span>
                      </AnimatePresence>

                      <button
                        onClick={() => setIsAnnouncementVisible(false)}
                        className="absolute right-0 text-white hover:text-gray-200 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 h-0.5 bg-white/20 w-full">
                      <motion.div
                        className="h-full"
                        style={{
                          backgroundColor: restaurantConfig.accentColor,
                        }}
                        initial={{ width: 0 }}
                        animate={{
                          width: `${
                            ((currentSlide + 1) / announcements.length) * 100
                          }%`,
                        }}
                        transition={{ duration: 4, ease: "linear" }}
                      />
                    </div>
                  </div>
                </div>
              )}

            {/* Social Media Links (when no announcement) */}
            {(!restaurantConfig.announcement?.isActive ||
              !isAnnouncementVisible) &&
              restaurantConfig.socialMedia.length > 0 && (
                <div className="py-2 px-4">
                  <div className="container mx-auto flex justify-end items-center space-x-4">
                    {restaurantConfig.socialMedia.map((social) => {
                      const IconComponent = socialIcons[social.platform];
                      return (
                        <motion.div
                          key={social.platform}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Link
                            href={social.url}
                            className="text-white hover:text-gray-200 transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                          >
                            <IconComponent size={18} />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Level 2: Main Navigation */}
      <motion.nav
        className={`bg-white transition-all duration-300 ${
          isScrolled ? "shadow-lg" : "shadow-md"
        }`}
        animate={{ y: isScrolled ? 0 : 0 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo/Brand */}
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
            >
              <Link href="/" className="flex items-center space-x-3">
                {restaurantConfig.logo ? (
                  <Image
                    src={restaurantConfig.logo}
                    alt={`${restaurantConfig.name} logo`}
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: restaurantConfig.primaryColor }}
                  >
                    {restaurantConfig.name.charAt(0)}
                  </div>
                )}
                <span
                  className="text-xl lg:text-2xl font-bold"
                  style={{ color: restaurantConfig.primaryColor }}
                >
                  {restaurantConfig.name}
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {restaurantConfig.navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-gray-900 font-medium transition-colors relative group"
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: restaurantConfig.accentColor }}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Order Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Animated Order Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/commander"
                  className="relative inline-flex items-center space-x-2 px-6 py-3 text-white font-semibold rounded-full transition-all duration-300 overflow-hidden group"
                  style={{ backgroundColor: restaurantConfig.accentColor }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0"
                    style={{ backgroundColor: restaurantConfig.primaryColor }}
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Button Content */}
                  <div className="relative flex items-center space-x-2">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    >
                      <ShoppingBag size={18} />
                    </motion.div>
                    <span>Commander</span>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                    >
                      <Sparkles size={16} />
                    </motion.div>
                  </div>
                </Link>
              </motion.div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors"
                aria-label="Toggle menu"
              >
                <motion.div
                  animate={{ rotate: isMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {restaurantConfig.navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className="block py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Social Media in Mobile */}
                {restaurantConfig.socialMedia.length > 0 && (
                  <div className="pt-4 border-t">
                    <div className="flex justify-center space-x-6">
                      {restaurantConfig.socialMedia.map((social) => {
                        const IconComponent = socialIcons[social.platform];
                        return (
                          <Link
                            key={social.platform}
                            href={social.url}
                            className="text-gray-600 hover:text-gray-800 transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                          >
                            <IconComponent size={20} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
