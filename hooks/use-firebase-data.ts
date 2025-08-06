"use client";

import { useState, useEffect } from 'react';
import { Device, Alert } from '@/types/device';

// Mock data that simulates Firebase data
const mockDevices: Device[] = [
  {
    id: '1',
    name: 'Temperature Sensor A1',
    type: 'temperature',
    status: 'online',
    location: { lat: 40.7128, lng: -74.0060, address: 'New York, NY' },
    temperature: 22.5,
    humidity: 65,
    windSpeed: 12,
    gasLevel: 0.02,
    batteryLevel: 85,
    signalStrength: -45,
    lastUpdate: new Date(),
    thresholds: {
      temperature: { min: 18, max: 30 },
      humidity: { min: 40, max: 80 },
      windSpeed: { min: 0, max: 25 },
      gasLevel: { min: 0, max: 0.1 }
    }
  },
  {
    id: '2',
    name: 'Humidity Monitor B2',
    type: 'humidity',
    status: 'online',
    location: { lat: 34.0522, lng: -118.2437, address: 'Los Angeles, CA' },
    temperature: 28.1,
    humidity: 45,
    windSpeed: 8,
    gasLevel: 0.01,
    batteryLevel: 92,
    signalStrength: -38,
    lastUpdate: new Date(),
    thresholds: {
      temperature: { min: 20, max: 35 },
      humidity: { min: 30, max: 70 },
      windSpeed: { min: 0, max: 20 },
      gasLevel: { min: 0, max: 0.08 }
    }
  },
  {
    id: '3',
    name: 'Wind Speed Detector C3',
    type: 'wind',
    status: 'warning',
    location: { lat: 41.8781, lng: -87.6298, address: 'Chicago, IL' },
    temperature: 15.3,
    humidity: 78,
    windSpeed: 32,
    gasLevel: 0.03,
    batteryLevel: 67,
    signalStrength: -52,
    lastUpdate: new Date(),
    thresholds: {
      temperature: { min: 10, max: 25 },
      humidity: { min: 50, max: 85 },
      windSpeed: { min: 0, max: 30 },
      gasLevel: { min: 0, max: 0.05 }
    }
  },
  {
    id: '4',
    name: 'Gas Level Monitor D4',
    type: 'gas',
    status: 'critical',
    location: { lat: 29.7604, lng: -95.3698, address: 'Houston, TX' },
    temperature: 35.2,
    humidity: 88,
    windSpeed: 5,
    gasLevel: 0.12,
    batteryLevel: 23,
    signalStrength: -68,
    lastUpdate: new Date(),
    thresholds: {
      temperature: { min: 15, max: 32 },
      humidity: { min: 40, max: 85 },
      windSpeed: { min: 0, max: 15 },
      gasLevel: { min: 0, max: 0.1 }
    }
  },
  {
    id: '5',
    name: 'Multi-Sensor E5',
    type: 'multi',
    status: 'offline',
    location: { lat: 47.6062, lng: -122.3321, address: 'Seattle, WA' },
    temperature: 18.7,
    humidity: 72,
    windSpeed: 18,
    gasLevel: 0.04,
    batteryLevel: 0,
    signalStrength: -85,
    lastUpdate: new Date(Date.now() - 300000), // 5 minutes ago
    thresholds: {
      temperature: { min: 12, max: 28 },
      humidity: { min: 45, max: 80 },
      windSpeed: { min: 0, max: 25 },
      gasLevel: { min: 0, max: 0.06 }
    }
  }
];

const mockAlerts: Alert[] = [
  {
    id: '1',
    deviceId: '4',
    deviceName: 'Gas Level Monitor D4',
    type: 'critical',
    message: 'Gas level exceeds safe threshold (0.12 > 0.1)',
    createdAt: new Date(Date.now() - 120000), // 2 minutes ago
    acknowledged: false,
    severity: 'high'
  },
  {
    id: '2',
    deviceId: '3',
    deviceName: 'Wind Speed Detector C3',
    type: 'warning',
    message: 'Wind speed above normal range (32 > 30 km/h)',
    createdAt: new Date(Date.now() - 300000), // 5 minutes ago
    acknowledged: false,
    severity: 'medium'
  },
  {
    id: '3',
    deviceId: '4',
    deviceName: 'Gas Level Monitor D4',
    type: 'warning',
    message: 'Low battery level detected (23%)',
    createdAt: new Date(Date.now() - 600000), // 10 minutes ago
    acknowledged: true,
    severity: 'low'
  },
  {
    id: '4',
    deviceId: '5',
    deviceName: 'Multi-Sensor E5',
    type: 'critical',
    message: 'Device offline - no data received for 5 minutes',
    createdAt: new Date(Date.now() - 300000), // 5 minutes ago
    acknowledged: false,
    severity: 'high'
  }
];

export function useSafeFirebaseData() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected'>('disconnected');

  useEffect(() => {
    // Simulate loading time
    const loadingTimer = setTimeout(() => {
      setDevices(mockDevices);
      setAlerts(mockAlerts);
      setLoading(false);
      setConnectionStatus('disconnected'); // Always show as demo data
    }, 1000);

    // Simulate real-time updates
    const updateInterval = setInterval(() => {
      setDevices(prevDevices => 
        prevDevices.map(device => ({
          ...device,
          temperature: device.temperature + (Math.random() - 0.5) * 2,
          humidity: Math.max(0, Math.min(100, device.humidity + (Math.random() - 0.5) * 5)),
          windSpeed: Math.max(0, device.windSpeed + (Math.random() - 0.5) * 3),
          gasLevel: Math.max(0, device.gasLevel + (Math.random() - 0.5) * 0.01),
          batteryLevel: device.status !== 'offline' ? Math.max(0, device.batteryLevel - Math.random() * 0.1) : 0,
          lastUpdate: new Date()
        }))
      );
    }, 5000);

    return () => {
      clearTimeout(loadingTimer);
      clearInterval(updateInterval);
    };
  }, []);

  return {
    devices,
    alerts,
    loading,
    connectionStatus
  };
}
