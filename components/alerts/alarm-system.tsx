"use client";

import { useEffect, useRef } from "react";
import { useSafeFirebaseData } from "@/hooks/use-safe-firebase-data";
import { toast } from "@/hooks/use-toast";

export function AlarmSystem() {
  const { alerts } = useSafeFirebaseData();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastAlertRef = useRef<string | null>(null);

  useEffect(() => {
    // Create audio element for alarm sound
    if (typeof window !== 'undefined' && !audioRef.current) {
      audioRef.current = new Audio();
      // Using a data URL for a simple beep sound
      audioRef.current.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTuR2O/Eeyw';
      audioRef.current.volume = 0.5;
    }
  }, []);

  useEffect(() => {
    const unacknowledgedAlerts = alerts.filter(alert => !alert.acknowledged);
    const latestAlert = unacknowledgedAlerts[0];
    
    if (latestAlert && latestAlert.id !== lastAlertRef.current) {
      // Check if this is a new alert (created in the last 10 seconds)
      const now = new Date();
      const alertTime = new Date(latestAlert.createdAt);
      const timeDiff = now.getTime() - alertTime.getTime();
      
      if (timeDiff < 10000) { // 10 seconds
        // Play alarm sound
        if (audioRef.current) {
          audioRef.current.play().catch(console.error);
        }

        // Show critical toast notification
        toast({
          title: "🚨 CRITICAL THRESHOLD BREACH",
          description: (
            <div className="flex items-start space-x-2">
              <div className="flex-shrink-0">
                {latestAlert.type === 'temperature' && '🌡️'}
                {latestAlert.type === 'humidity' && '💧'}
                {latestAlert.type === 'windSpeed' && '💨'}
                {latestAlert.type === 'gasLevel' && '⚡'}
              </div>
              <div>
                <p className="font-semibold text-white">{latestAlert.deviceName}</p>
                <p className="text-sm text-red-100">{latestAlert.message}</p>
                <p className="text-xs text-red-200 mt-1">
                  Immediate attention required!
                </p>
              </div>
            </div>
          ),
          variant: "destructive",
          duration: 15000,
        });

        // Update last alert reference
        lastAlertRef.current = latestAlert.id;
      }
    }
  }, [alerts]);

  return null;
}
