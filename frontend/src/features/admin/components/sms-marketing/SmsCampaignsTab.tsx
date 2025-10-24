"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Search,
  Eye,
  Edit,
  Trash2,
  Play,
  Pause,
  MoreHorizontal,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable } from "@/components/ui/data-table";

interface SmsCampaign {
  id: string;
  name: string;
  message: string;
  status: "draft" | "scheduled" | "sent" | "active" | "paused";
  recipients: number;
  deliveryRate: number;
  responseRate: number;
  createdAt: string;
  scheduledAt?: string;
}

const mockSmsCampaigns: SmsCampaign[] = [
  {
    id: "1",
    name: "Flash Sale Alert",
    message: "🔥 Flash Sale! 50% off selected items. Limited time only!",
    status: "sent",
    recipients: 2150,
    deliveryRate: 98.5,
    responseRate: 12.3,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Order Updates",
    message: "Your order is on its way! Track: {{tracking_link}}",
    status: "active",
    recipients: 1875,
    deliveryRate: 99.2,
    responseRate: 5.8,
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    name: "Weekend Promotion",
    message: "Weekend Special: Free shipping on orders over $50!",
    status: "draft",
    recipients: 0,
    deliveryRate: 0,
    responseRate: 0,
    createdAt: "2024-01-20",
  },
];

const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "active":
      return "default";
    case "sent":
      return "secondary";
    case "draft":
      return "outline";
    case "scheduled":
      return "secondary";
    case "paused":
      return "destructive";
    default:
      return "outline";
  }
};

export function SmsCampaignsTab() {
  const [searchTerm, setSearchTerm] = useState("");

  const columns = [
    {
      accessorKey: "name",
      header: "Campaign Name",
      cell: ({ row }: { row: { original: SmsCampaign } }) => (
        <div>
          <div className="font-medium">{row.original.name}</div>
          <div className="text-sm text-gray-500 max-w-xs truncate">
            {row.original.message}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: { row: { original: SmsCampaign } }) => (
        <Badge variant={getStatusBadgeVariant(row.original.status)}>
          {row.original.status}
        </Badge>
      ),
    },
    {
      accessorKey: "recipients",
      header: "Recipients",
      cell: ({ row }: { row: { original: SmsCampaign } }) =>
        row.original.recipients.toLocaleString(),
    },
    {
      accessorKey: "deliveryRate",
      header: "Delivery Rate",
      cell: ({ row }: { row: { original: SmsCampaign } }) =>
        `${row.original.deliveryRate}%`,
    },
    {
      accessorKey: "responseRate",
      header: "Response Rate",
      cell: ({ row }: { row: { original: SmsCampaign } }) =>
        `${row.original.responseRate}%`,
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }: { row: { original: SmsCampaign } }) =>
        new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: { row: { original: SmsCampaign } }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              View
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            {row.original.status === "active" ? (
              <DropdownMenuItem>
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem>
                <Play className="mr-2 h-4 w-4" />
                Start
              </DropdownMenuItem>
            )}
            <DropdownMenuItem className="text-red-600">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const filteredCampaigns = mockSmsCampaigns.filter(
    (campaign) =>
      campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search SMS campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSmsCampaigns.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockSmsCampaigns.filter((c) => c.status === "active").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Delivery Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.9%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Response Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9.1%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>SMS Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={filteredCampaigns} />
        </CardContent>
      </Card>
    </div>
  );
}
