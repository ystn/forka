"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Martinez",
      role: "Owner",
      restaurant: "Bella Vista Restaurant",
      image: "/images/testimonials/sarah-martinez.jpg",
      rating: 5,
      text: "LeMarket.io transformed our business completely. We saw a 40% increase in orders within the first month. The platform is incredibly easy to use and our customers love the seamless ordering experience.",
      highlight: "40% increase in orders within the first month",
    },
    {
      id: 2,
      name: "Marco Rodriguez",
      role: "General Manager",
      restaurant: "El Corazón Mexicano",
      image: "/images/testimonials/marco-rodriguez.jpg",
      rating: 5,
      text: "The loyalty program feature has been a game-changer for us. Our repeat customer rate has doubled, and the analytics help us understand our customers better than ever before.",
      highlight: "Repeat customer rate doubled",
    },
    {
      id: 3,
      name: "Jennifer Chen",
      role: "Co-Owner",
      restaurant: "Golden Dragon Asian Cuisine",
      image: "/images/testimonials/jennifer-chen.jpg",
      rating: 5,
      text: "What impressed me most is how quickly we could get up and running. In just one day, we had a beautiful website and were taking online orders. The support team is absolutely fantastic.",
      highlight: "Up and running in just one day",
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Owner",
      restaurant: "Thompson&apos;s Grill House",
      image: "/images/testimonials/david-thompson.jpg",
      rating: 5,
      text: "The efficiency gains have been incredible. We&apos;ve saved 15 hours per week on manual processes, and our staff can focus on what they do best - creating amazing food experiences.",
      highlight: "Saved 15 hours per week",
    },
    {
      id: 5,
      name: "Lisa Patel",
      role: "Restaurant Manager",
      restaurant: "Spice Route",
      image: "/images/testimonials/lisa-patel.jpg",
      rating: 5,
      text: "Our revenue has increased by 35% since we started using LeMarket.io. The marketing tools are powerful yet simple to use, and we&apos;ve been able to reach customers we never could before.",
      highlight: "35% revenue increase",
    },
    {
      id: 6,
      name: "Ahmed Hassan",
      role: "Owner",
      restaurant: "Mediterranean Delights",
      image: "/images/testimonials/ahmed-hassan.jpg",
      rating: 5,
      text: "The platform handles everything seamlessly - from orders to payments to customer management. It&apos;s like having a dedicated tech team without the overhead costs.",
      highlight: "Seamless end-to-end solution",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2" />
            Customer Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Loved by{" "}
            <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
              Restaurant Owners
            </span>{" "}
            Everywhere
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what restaurant
            owners are saying about their experience with LeMarket.io.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-blue-600" />
              </div>
              <CardContent className="p-6 space-y-4">
                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 leading-relaxed italic">
                  &quot;{testimonial.text}&quot;
                </p>

                {/* Highlight */}
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r">
                  <p className="text-sm font-medium text-blue-800">
                    ✨ {testimonial.highlight}
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-blue-600 font-medium">
                      {testimonial.restaurant}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Trusted by Restaurant Owners Worldwide
            </h3>
            <p className="text-gray-600">
              Join the growing community of successful restaurants
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                500+
              </div>
              <div className="text-gray-600">Happy Restaurants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                1M+
              </div>
              <div className="text-gray-600">Orders Processed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                4.9★
              </div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                24/7
              </div>
              <div className="text-gray-600">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
