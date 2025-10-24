"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, TrendingUp, BarChart3, Clock, Users } from "lucide-react";

export function CaseStudiesSection() {
  const caseStudies = [
    {
      id: 1,
      title: "How Restaurant Milano Increased Revenue by 30%",
      excerpt:
        "Discover how Milano transformed their business with our online ordering platform and loyalty program, leading to significant growth in just 6 months.",
      image: "/images/case-studies/milano-restaurant.jpg",
      stats: [
        { icon: TrendingUp, label: "Revenue Increase", value: "30%" },
        { icon: Users, label: "New Customers", value: "150%" },
        { icon: Clock, label: "Order Processing", value: "60% Faster" },
      ],
      category: "Revenue Growth",
      readTime: "5 min read",
      date: "Dec 2023",
    },
    {
      id: 2,
      title: "Systemize Your Business: From Chaos to Streamlined Operations",
      excerpt:
        "Learn how Bistro Central streamlined their operations, reduced manual work by 80%, and improved customer satisfaction using our comprehensive restaurant management system.",
      image: "/images/case-studies/bistro-central.jpg",
      stats: [
        { icon: BarChart3, label: "Efficiency Gain", value: "80%" },
        { icon: Users, label: "Customer Satisfaction", value: "95%" },
        { icon: Clock, label: "Time Saved", value: "20 hrs/week" },
      ],
      category: "Operations",
      readTime: "7 min read",
      date: "Nov 2023",
    },
  ];

  return (
    <section id="case-studies" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
            <BarChart3 className="w-4 h-4 mr-2" />
            Success Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Real Results from{" "}
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Real Restaurants
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how restaurants like yours have transformed their business with
            our platform. From revenue growth to operational efficiency,
            discover what&apos;s possible.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {caseStudies.map((study) => (
            <Card
              key={study.id}
              className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
            >
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-sm font-medium rounded-full">
                      {study.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 text-white/80 text-sm">
                    {study.readTime}
                  </div>
                </div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">{study.date}</span>
                </div>
                <CardTitle className="text-xl font-bold leading-tight group-hover:text-blue-600 transition-colors">
                  {study.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-600 leading-relaxed">{study.excerpt}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {study.stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="flex justify-center mb-2">
                        <stat.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-lg font-bold text-gray-900">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors"
                >
                  Read Full Case Study
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join hundreds of restaurants that have already transformed their
              business. Start your free trial today and see results in the first
              month.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Start Your Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
