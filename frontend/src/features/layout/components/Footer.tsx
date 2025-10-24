"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Heart,
} from "lucide-react";
import { RestaurantLayoutConfig } from "../types";

interface FooterProps {
  restaurantConfig: RestaurantLayoutConfig;
}

const socialIcons = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  phone: Phone,
  tiktok: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.01z" />
    </svg>
  ),
};

export default function Footer({ restaurantConfig }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Level 1: Main Footer Content */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Column 1: Brand & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Logo/Brand */}
            <div className="flex items-center space-x-3">
              {restaurantConfig.logo ? (
                <Image
                  src={restaurantConfig.logo}
                  alt={`${restaurantConfig.name} logo`}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              ) : (
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                  style={{ backgroundColor: restaurantConfig.primaryColor }}
                >
                  {restaurantConfig.name.charAt(0)}
                </div>
              )}
              <h3
                className="text-2xl font-bold"
                style={{ color: restaurantConfig.primaryColor }}
              >
                {restaurantConfig.name}
              </h3>
            </div>

            {/* Headline & Description */}
            <div>
              <h4 className="text-lg font-semibold mb-3">
                {restaurantConfig.footer.headline}
              </h4>
              <p className="text-gray-300 leading-relaxed">
                {restaurantConfig.footer.description}
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-3">
              {restaurantConfig.footer.address && (
                <div className="flex items-start space-x-3">
                  <MapPin
                    size={18}
                    className="mt-1 flex-shrink-0"
                    style={{ color: restaurantConfig.accentColor }}
                  />
                  <span className="text-gray-300">
                    {restaurantConfig.footer.address}
                  </span>
                </div>
              )}
              {restaurantConfig.footer.phone && (
                <div className="flex items-center space-x-3">
                  <Phone
                    size={18}
                    style={{ color: restaurantConfig.accentColor }}
                  />
                  <Link
                    href={`tel:${restaurantConfig.footer.phone}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {restaurantConfig.footer.phone}
                  </Link>
                </div>
              )}
              {restaurantConfig.footer.email && (
                <div className="flex items-center space-x-3">
                  <Mail
                    size={18}
                    style={{ color: restaurantConfig.accentColor }}
                  />
                  <Link
                    href={`mailto:${restaurantConfig.footer.email}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {restaurantConfig.footer.email}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Column 2: Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Liens rapides</h4>
            <div className="space-y-3">
              {restaurantConfig.navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    className="block text-gray-300 hover:text-white transition-colors relative group"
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

            {/* Quick Action Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="pt-4"
            >
              <Link
                href="/commander"
                className="inline-flex items-center space-x-2 px-6 py-3 text-white font-semibold rounded-lg transition-all duration-300"
                style={{ backgroundColor: restaurantConfig.accentColor }}
              >
                <span>Commander maintenant</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Column 3: Legal Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Mentions légales</h4>
            <div className="space-y-3">
              {restaurantConfig.footer.legalLinks.map((link) => (
                <motion.div
                  key={link.href}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    className="block text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="pt-4">
              <h5 className="font-semibold mb-3">Newsletter</h5>
              <p className="text-gray-300 text-sm mb-4">
                Recevez nos dernières offres et nouveautés
              </p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-gray-500 focus:outline-none text-sm"
                />
                <button
                  className="px-4 py-2 rounded-lg text-white font-medium text-sm transition-colors"
                  style={{ backgroundColor: restaurantConfig.primaryColor }}
                >
                  S'abonner
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Level 2: Bottom Bar */}
      <div
        className="border-t"
        style={{ borderColor: `${restaurantConfig.primaryColor}20` }}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 text-gray-400 text-sm"
            >
              <span>
                © {currentYear} {restaurantConfig.name}. Tous droits réservés.
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <span>Fait avec</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Heart
                    size={14}
                    className="text-red-500"
                    fill="currentColor"
                  />
                </motion.div>
                <span>par LeMarket.io</span>
              </span>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              {restaurantConfig.socialMedia.map((social) => {
                const IconComponent = socialIcons[social.platform];
                return (
                  <motion.div
                    key={social.platform}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      href={social.url}
                      className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <IconComponent size={20} />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
