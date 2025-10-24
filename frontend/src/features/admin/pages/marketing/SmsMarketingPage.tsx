"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, FileText, BarChart3, MessageSquare } from "lucide-react";
import { SmsCampaignsTab } from "../../components/sms-marketing/SmsCampaignsTab";
import { SmsTemplatesTab } from "../../components/sms-marketing/SmsTemplatesTab";

export function SmsMarketingPage() {
  const [activeTab, setActiveTab] = useState("campaigns");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            SMS Marketing
          </h2>
          <p className="text-gray-600 mt-1">
            Manage SMS campaigns and notifications
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New SMS Campaign
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="campaigns" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Campaigns
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Templates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="mt-6">
          <SmsCampaignsTab />
        </TabsContent>

        <TabsContent value="templates" className="mt-6">
          <SmsTemplatesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
