"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Search,
  Eye,
  Edit,
  Copy,
  Trash2,
  MoreHorizontal,
  Plus,
  MessageSquare,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface SmsTemplate {
  id: string;
  name: string;
  message: string;
  category: string;
  lastModified: string;
  usageCount: number;
  characterCount: number;
}

const mockSmsTemplates: SmsTemplate[] = [
  {
    id: "1",
    name: "Flash Sale Alert",
    message:
      "🔥 Flash Sale! 50% off selected items. Limited time only! Shop now: {{link}}",
    category: "Promotional",
    lastModified: "2024-01-15",
    usageCount: 15,
    characterCount: 78,
  },
  {
    id: "2",
    name: "Order Confirmation",
    message:
      "Order confirmed! Order #{{order_number}} will be delivered by {{date}}. Track: {{tracking_link}}",
    category: "Transactional",
    lastModified: "2024-01-10",
    usageCount: 234,
    characterCount: 95,
  },
  {
    id: "3",
    name: "Delivery Update",
    message:
      "Your order is out for delivery! Expected arrival: {{time}}. Track live: {{link}}",
    category: "Transactional",
    lastModified: "2024-01-08",
    usageCount: 167,
    characterCount: 84,
  },
  {
    id: "4",
    name: "Welcome Message",
    message:
      "Welcome to LeMarket.io! 🎉 Use code WELCOME10 for 10% off your first order.",
    category: "Welcome",
    lastModified: "2024-01-20",
    usageCount: 89,
    characterCount: 76,
  },
];

const categoryColors: Record<string, string> = {
  Promotional: "bg-green-100 text-green-800",
  Transactional: "bg-blue-100 text-blue-800",
  Welcome: "bg-purple-100 text-purple-800",
  Reminder: "bg-orange-100 text-orange-800",
};

export function SmsTemplatesTab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredTemplates = mockSmsTemplates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      !selectedCategory || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(
    new Set(mockSmsTemplates.map((t) => t.category))
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search SMS templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New SMS Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    {template.name}
                  </CardTitle>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      Preview
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      categoryColors[template.category]
                    }`}
                  >
                    {template.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    {template.characterCount}/160 chars
                  </span>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {template.message}
                  </p>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Used {template.usageCount} times</span>
                  <span>
                    Modified{" "}
                    {new Date(template.lastModified).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No SMS templates found
            </h3>
            <p className="text-gray-600 text-center mb-4">
              {searchTerm || selectedCategory
                ? "No templates match your current filters."
                : "You haven't created any SMS templates yet."}
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First SMS Template
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
