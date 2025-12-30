import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { dummyData } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";
import type { Activity } from "@/lib/types";
import { Phone, Globe } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const InstagramIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><title>Instagram</title><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.936 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.314.936 20.647.525 19.86.22c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.056 1.17-.249 1.805-.415 2.227a2.48 2.48 0 0 1-.896 1.382c-.42.419-.82.679-1.381.896-.422.164-1.057.36-2.227.413-1.266.057-1.646.07-4.85.07s-3.585-.015-4.85-.074c-1.17-.056-1.805-.249-2.227-.415a2.48 2.48 0 0 1-1.382-.896c-.419-.42-.679-.82-1.381-.896-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s.015-3.585.074-4.85c.056-1.17.249-1.805.415-2.227.217-.562.477-.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057-.36 2.227-.413C8.415 2.18 8.797 2.16 12 2.16zm0 9.24a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>;
const FacebookIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><title>Facebook</title><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
const GoogleMapsIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><title>Google Maps</title><path d="M12 0C7.803 0 4.363 3.442 4.363 7.639c0 4.24 7.637 16.361 7.637 16.361s7.637-12.12 7.637-16.36C19.637 3.442 16.197 0 12 0zm0 11.458c-2.11 0-3.818-1.708-3.818-3.818S9.89 3.82 12 3.82s3.818 1.71 3.818 3.82-1.709 3.818-3.818 3.818z"/></svg>

const channelInfo: Record<string, { icon: React.ReactNode; color: string }> = {
  phone: { icon: <Phone className="h-5 w-5" />, color: "bg-blue-500" },
  instagram: { icon: <InstagramIcon />, color: "bg-pink-500" },
  facebook: { icon: <FacebookIcon />, color: "bg-indigo-500" },
  google_maps: { icon: <GoogleMapsIcon />, color: "bg-green-500" },
  website_form: { icon: <Globe className="h-5 w-5" />, color: "bg-purple-500" },
};

const actionText: Record<Activity['action'], string> = {
    msg_received: 'sent a message',
    missed_call: 'missed a call from',
    form_submitted: 'submitted a form',
}

export function ActivityFeed({ className }: { className?: string }) {
  const activities = dummyData.recent_activity;

  return (
    <Card className={cn("border bg-card/50 backdrop-blur-lg", className)}>
      <CardHeader>
        <CardTitle>Live Activity Feed</CardTitle>
        <CardDescription>Real-time incoming events from your channels.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start gap-4 animate-in fade-in-50" style={{animationDelay: `${index * 100}ms`}}>
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-full text-white", channelInfo[activity.channel]?.color || 'bg-gray-500')}>
                {channelInfo[activity.channel]?.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-semibold">{activity.lead}</span> {actionText[activity.action]}
                </p>
                <p className="text-sm text-muted-foreground italic">"{activity.excerpt}"</p>
                <p className="text-xs text-muted-foreground/70 mt-1">
                  {formatDistanceToNow(new Date(activity.ts), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
