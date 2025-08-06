"use client";

import { useEffect } from "react";
import { useSafeFirebaseData } from "@/hooks/use-safe-firebase-data";
import { toast } from "@/hooks/use-toast";

export function AlertNotification() {
  const { alerts } = useSafeFirebaseData();

  useEffect(() => {
    // Get the latest unacknowledged alert
    const latestAlert = alerts.filter(alert => !alert.acknowledged)[0];
    
    if (latestAlert) {
      // Check if this alert was created in the last 5 seconds (new alert)
      const now = new Date();
      const alertTime = new Date(latestAlert.createdAt);
      const timeDiff = now.getTime() - alertTime.getTime();
      
      if (timeDiff < 5000) { // 5 seconds
        const getIcon = () => {
          switch (latestAlert.type) {
            case 'temperature':
              return '🌡️';
            case 'humidity':
              return '💧';
            case 'windSpeed':
              return '💨';
            case 'gasLevel':
              return '⚡';
            default:
              return '⚠️';
          }
        };

        toast({
          title: `${getIcon()} THRESHOLD ALERT`,
          description: (
            <div>
              <p className="font-semibold">{latestAlert.deviceName}</p>
              <p className="text-sm">{latestAlert.message}</p>
            </div>
          ),
          variant: "destructive",
          duration: 10000,
        });
      }
    }
  }, [alerts]);

  return null;
}
