"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { dummyData } from "@/lib/dummy-data";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Rocket, Eye, Mail, MessageSquare } from "lucide-react";

const formSchema = z.object({
  channel: z.enum(["sms", "email", "both"]),
  audience: z.string(),
  templateId: z.string(),
  subject: z.string(),
  body: z.string(),
});

export function CampaignComposer() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      channel: "both",
      audience: "new_leads",
      templateId: dummyData.campaign_templates[0].id,
      subject: dummyData.campaign_templates[0].subject,
      body: dummyData.campaign_templates[0].body,
    },
  });

  const selectedTemplateId = form.watch("templateId");
  
  function onTemplateChange(templateId: string) {
    const template = dummyData.campaign_templates.find(t => t.id === templateId);
    if (template) {
        form.setValue("templateId", templateId);
        form.setValue("subject", template.subject);
        form.setValue("body", template.body);
    }
  }
  
  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Here you would call the API to launch the campaign
  }

  return (
    <Card className="border bg-card/50 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          Campaign Composer
        </CardTitle>
        <CardDescription>Create and launch an instant email or SMS reactivation campaign.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="channel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Channel</FormLabel>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex items-center gap-4">
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <RadioGroupItem value="sms" id="sms" />
                        <FormLabel htmlFor="sms">SMS</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <RadioGroupItem value="email" id="email" />
                        <FormLabel htmlFor="email">Email</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <RadioGroupItem value="both" id="both" />
                        <FormLabel htmlFor="both">Both</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="audience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Audience Segment</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select an audience" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="new_leads">New Leads (last 7d)</SelectItem>
                          <SelectItem value="unbooked">Unbooked Leads (24-90d)</SelectItem>
                          <SelectItem value="no_shows">No-shows (30d)</SelectItem>
                          <SelectItem value="custom">Custom Segment</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="templateId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Template</FormLabel>
                      <Select onValueChange={onTemplateChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select a template" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {dummyData.campaign_templates.map(template => (
                            <SelectItem key={template.id} value={template.id}>{template.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                    </FormItem>
                  )}
                />
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Body</FormLabel>
                    <FormControl><Textarea {...field} rows={6} /></FormControl>
                  </FormItem>
                )}
              />
              <div className="flex gap-4">
                <Button type="submit" className="w-full" size="lg">Launch Campaign &mdash; Capture More</Button>
                <Button variant="outline" type="button" size="lg"><Eye className="mr-2 h-4 w-4" /> Preview</Button>
              </div>
            </div>
            <div className="space-y-4 rounded-lg bg-muted/30 p-4">
                <h3 className="font-semibold text-lg">Live Preview</h3>
                <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-background">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"><Mail className="h-4 w-4"/> Email Preview</h4>
                        <p className="text-sm font-bold mt-2">{form.watch("subject")}</p>
                        <p className="text-sm mt-1 text-muted-foreground">{form.watch("body").replace('{{first_name}}', 'Jane').replace('{{service}}', 'service').replace('{{booking_link}}', 'your-booking-link.com')}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-background">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"><MessageSquare className="h-4 w-4"/> SMS Preview</h4>
                        <p className="text-sm mt-1 text-muted-foreground">{form.watch("body").replace('{{first_name}}', 'John').replace('{{service}}', 'service').replace('{{booking_link}}', 'your-booking-link.com')}</p>
                    </div>
                </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
