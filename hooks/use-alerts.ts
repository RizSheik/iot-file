import { useState, useEffect } from 'react';
import { Alert } from '@/types/device';

// Mock alerts data with more examples
const generateMockAlerts = (): Alert[] => [
  {
    id: "alert1",
    deviceId: "device2",
    deviceName: "TestDevice742",
    type: 'windSpeed',
    value: 32,
    threshold: 25,
    message: "Wind speed exceeded threshold: 32 m/s > 25 m/s",
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    acknowledged: false
  },
  {
    id: "alert2",
    deviceId: "device5",
    deviceName: "TestingDevice",
    type: 'temperature',
    value: 29,
    threshold: 28,
    message: "Temperature exceeded threshold: 29°C > 28°C",
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    acknowledged: true,
    acknowledgedAt: new Date(Date.now() - 1000 * 60 * 45) // 45 minutes ago
  },
  {
    id: "alert3",
    deviceId: "device3",
    deviceName: "TD 5",
    type: 'windSpeed',
    value: 45,
    threshold: 40,
    message: "Wind speed exceeded threshold: 45 m/s > 40 m/s",
    createdAt: new Date(Date.now() - 1000 * 60 * 90), // 1.5 hours ago
    acknowledged: false
  },
  {
    id: "alert4",
    deviceId: "device5",
    deviceName: "TestingDevice",
    type: 'humidity',
    value: 320,
    threshold: 300,
    message: "Humidity exceeded threshold: 320% > 300%",
    createdAt: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    acknowledged: true,
    acknowledgedAt: new Date(Date.now() - 1000 * 60 * 100) // 1h 40m ago
  }
];

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setAlerts(generateMockAlerts());
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Function to acknowledge alert (for demo purposes)
  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId
          ? { ...alert, acknowledged: true, acknowledgedAt: new Date() }
          : alert
      )
    );
  };

  return { alerts, loading, error, acknowledgeAlert };
}
