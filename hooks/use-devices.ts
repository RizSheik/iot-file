import { useState, useEffect } from 'react';
import { Device } from '@/types/device';

// Comprehensive mock data for development
const mockDevices: Device[] = [
  {
    id: "device1",
    name: "ET",
    temperature: 0,
    humidity: 0,
    windSpeed: 0,
    gasLevel: 0,
    latitude: 40.7128,
    longitude: -74.0060,
    status: 'offline',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: -10, max: 50 },
      humidity: { min: 0, max: 100 },
      windSpeed: { min: 0, max: 30 },
      gasLevel: { min: 0, max: 1000 }
    }
  },
  {
    id: "device2",
    name: "TestDevice742",
    temperature: 24,
    humidity: 47,
    windSpeed: 32,
    gasLevel: 0,
    latitude: 40.7589,
    longitude: -73.9851,
    status: 'online',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: 20, max: 30 },
      humidity: { min: 20, max: 80 },
      windSpeed: { min: 0, max: 25 },
      gasLevel: { min: 0, max: 500 }
    }
  },
  {
    id: "device3",
    name: "TD 5",
    temperature: 0,
    humidity: 20,
    windSpeed: 45,
    gasLevel: 0,
    latitude: 40.6892,
    longitude: -74.0445,
    status: 'offline',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: 0, max: 40 },
      humidity: { min: 0, max: 90 },
      windSpeed: { min: 0, max: 40 },
      gasLevel: { min: 0, max: 800 }
    }
  },
  {
    id: "device4",
    name: "DT 6",
    temperature: 0,
    humidity: 0,
    windSpeed: 0,
    gasLevel: 0,
    latitude: 40.6782,
    longitude: -73.9442,
    status: 'offline',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: 0, max: 35 },
      humidity: { min: 0, max: 85 },
      windSpeed: { min: 0, max: 35 },
      gasLevel: { min: 0, max: 600 }
    }
  },
  {
    id: "device5",
    name: "TestingDevice",
    temperature: 25,
    humidity: 32,
    windSpeed: 38,
    gasLevel: 0,
    latitude: 40.7505,
    longitude: -73.9934,
    status: 'online',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: 12, max: 28 },
      humidity: { min: 200, max: 300 },
      windSpeed: { min: 100, max: 200 },
      gasLevel: { min: 0, max: 400 }
    }
  },
  {
    id: "device6",
    name: "TD 2",
    temperature: 0,
    humidity: 0,
    windSpeed: 0,
    gasLevel: 0,
    latitude: 40.7282,
    longitude: -73.7949,
    status: 'offline',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: 0, max: 40 },
      humidity: { min: 0, max: 90 },
      windSpeed: { min: 0, max: 35 },
      gasLevel: { min: 0, max: 700 }
    }
  },
  {
    id: "device7",
    name: "TD 4",
    temperature: 0,
    humidity: 0,
    windSpeed: 0,
    gasLevel: 0,
    latitude: 40.6501,
    longitude: -73.9496,
    status: 'offline',
    lastUpdated: new Date(),
    thresholds: {
      temperature: { min: 0, max: 45 },
      humidity: { min: 0, max: 95 },
      windSpeed: { min: 0, max: 40 },
      gasLevel: { min: 0, max: 900 }
    }
  }
];

export function useDevices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setDevices(mockDevices);
      setLoading(false);
    }, 1000);

    // Simulate real-time updates
    const updateInterval = setInterval(() => {
      setDevices(prevDevices => 
        prevDevices.map(device => ({
          ...device,
          temperature: device.status === 'online' 
            ? Math.round((Math.random() * 40 - 10) * 10) / 10 
            : device.temperature,
          humidity: device.status === 'online' 
            ? Math.round(Math.random() * 100) 
            : device.humidity,
          windSpeed: device.status === 'online' 
            ? Math.round(Math.random() * 50 * 10) / 10 
            : device.windSpeed,
          gasLevel: device.status === 'online' 
            ? Math.round(Math.random() * 1000) 
            : device.gasLevel,
          lastUpdated: new Date()
        }))
      );
    }, 5000); // Update every 5 seconds

    return () => {
      clearTimeout(timer);
      clearInterval(updateInterval);
    };
  }, []);

  return { devices, loading, error };
}
