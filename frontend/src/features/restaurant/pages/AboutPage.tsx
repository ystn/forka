"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Clock,
  Users,
  Award,
  ChefHat,
  Heart,
  Utensils,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { AboutPageData, RestaurantConfig } from "../types";

interface AboutPageProps {
  aboutData: AboutPageData;
  restaurantConfig: RestaurantConfig;
}

export default function AboutPage({
  aboutData,
  restaurantConfig,
}: AboutPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              À propos de{" "}
              <span style={{ color: restaurantConfig.primaryColor }}>
                {restaurantConfig.name}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Découvrez l'histoire passionnante derrière votre restaurant
              préféré
            </p>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div
          className="absolute top-20 right-10 w-20 h-20 rounded-full blur-xl opacity-20 animate-pulse"
          style={{ backgroundColor: restaurantConfig.primaryColor }}
        />
        <div
          className="absolute bottom-20 left-10 w-32 h-32 rounded-full blur-xl opacity-20 animate-pulse delay-1000"
          style={{ backgroundColor: restaurantConfig.accentColor }}
        />
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <Image
                  src={aboutData.story.image}
                  alt="Notre histoire"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl object-cover w-full h-[400px]"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: restaurantConfig.accentColor }}
                    />
                    <span className="text-sm font-semibold text-gray-700">
                      Depuis {aboutData.story.foundedYear}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {aboutData.story.title}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {aboutData.story.description
                  .split("\n")
                  .map((paragraph, index) => (
                    <p key={index} className="text-lg">
                      {paragraph}
                    </p>
                  ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pt-4"
              >
                <Link
                  href="/menu"
                  className="inline-flex items-center space-x-2 px-6 py-3 text-white font-semibold rounded-lg transition-all duration-300"
                  style={{ backgroundColor: restaurantConfig.primaryColor }}
                >
                  <Utensils size={20} />
                  <span>Découvrir notre menu</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className="py-16 md:py-20 relative overflow-hidden"
        style={{ backgroundColor: `${restaurantConfig.primaryColor}10` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <motion.div variants={itemVariants} className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: restaurantConfig.primaryColor }}
              >
                <Clock size={32} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {aboutData.stats.yearsOfExperience}+
              </div>
              <div className="text-gray-600 font-medium">
                Années d'expérience
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: restaurantConfig.accentColor }}
              >
                <Users size={32} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {aboutData.stats.happyCustomers.toLocaleString()}+
              </div>
              <div className="text-gray-600 font-medium">
                Clients satisfaits
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: restaurantConfig.primaryColor }}
              >
                <ChefHat size={32} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {aboutData.stats.dishesServed.toLocaleString()}+
              </div>
              <div className="text-gray-600 font-medium">Plats servis</div>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: restaurantConfig.accentColor }}
              >
                <Award size={32} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {aboutData.stats.awards}
              </div>
              <div className="text-gray-600 font-medium">Récompenses</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {aboutData.mission.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {aboutData.mission.description}
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {aboutData.mission.values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center group hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{
                    backgroundColor: `${restaurantConfig.accentColor}20`,
                  }}
                >
                  <Heart
                    size={24}
                    style={{ color: restaurantConfig.accentColor }}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {value}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section
        className="py-16 md:py-20"
        style={{ backgroundColor: `${restaurantConfig.primaryColor}05` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Rencontrez notre équipe
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des passionnés dévoués à vous offrir la meilleure expérience
              culinaire
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {aboutData.team.map((member) => (
              <motion.div
                key={member.id}
                variants={itemVariants}
                className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p
                    className="font-semibold mb-3"
                    style={{ color: restaurantConfig.accentColor }}
                  >
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ce que disent nos clients
            </h2>
            <p className="text-lg text-gray-600">
              Leurs avis nous motivent chaque jour à nous dépasser
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {aboutData.testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(testimonial.date).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 md:py-20 relative overflow-hidden"
        style={{ backgroundColor: restaurantConfig.primaryColor }}
      >
        <div className="container mx-auto px-4 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à vivre l'expérience {restaurantConfig.name} ?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Rejoignez-nous pour un moment culinaire inoubliable
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/commander"
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300"
                >
                  <ChefHat size={20} />
                  <span>Commander maintenant</span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
                >
                  <MapPin size={20} />
                  <span>Nous contacter</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-10 right-10 w-24 h-24 border border-white/20 rounded-full animate-pulse" />
        <div className="absolute bottom-10 left-10 w-16 h-16 border border-white/20 rounded-full animate-pulse delay-1000" />
      </section>
    </div>
  );
}
