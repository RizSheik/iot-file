import { useState, useEffect, useCallback } from 'react';
import { Device, Alert } from '@/types/device';

// Enhanced mock data with more realistic values
const initialMockDevices: Device[] = [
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
  }
];

export function useDeviceManagement() {
  const [devices, setDevices] = useState<Device[]>(initialMockDevices);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  // Generate device ID
  const generateDeviceId = () => `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Add new device
  const addDevice = useCallback((deviceData: Omit<Device, 'id' | 'lastUpdated'>) => {
    const newDevice: Device = {
      ...deviceData,
      id: generateDeviceId(),
      lastUpdated: new Date()
    };
    
    setDevices(prev => [...prev, newDevice]);
  }, []);

  // Remove device
  const removeDevice = useCallback((deviceId: string) => {
    setDevices(prev => prev.filter(device => device.id !== deviceId));
    // Also remove related alerts
    setAlerts(prev => prev.filter(alert => alert.deviceId !== deviceId));
  }, []);

  // Update device
  const updateDevice = useCallback((deviceId: string, updates: Partial<Device>) => {
    setDevices(prev => prev.map(device => 
      device.id === deviceId 
        ? { ...device, ...updates, lastUpdated: new Date() }
        : device
    ));
  }, []);

  // Check thresholds and generate alerts
  const checkThresholds = useCallback((device: Device) => {
    const newAlerts: Alert[] = [];
    const now = new Date();

    // Check temperature
    if (device.temperature < device.thresholds.temperature.min || device.temperature > device.thresholds.temperature.max) {
      newAlerts.push({
        id: `alert_${Date.now()}_temp_${device.id}`,
        deviceId: device.id,
        deviceName: device.name,
        type: 'temperature',
        value: device.temperature,
        threshold: device.temperature > device.thresholds.temperature.max ? device.thresholds.temperature.max : device.thresholds.temperature.min,
        message: `Temperature ${device.temperature > device.thresholds.temperature.max ? 'exceeded' : 'below'} threshold: ${device.temperature}°C ${device.temperature > device.thresholds.temperature.max ? '>' : '<'} ${device.temperature > device.thresholds.temperature.max ? device.thresholds.temperature.max : device.thresholds.temperature.min}°C`,
        createdAt: now,
        acknowledged: false
      });
    }

    // Check humidity
    if (device.humidity < device.thresholds.humidity.min || device.humidity > device.thresholds.humidity.max) {
      newAlerts.push({
        id: `alert_${Date.now()}_humidity_${device.id}`,
        deviceId: device.id,
        deviceName: device.name,
        type: 'humidity',
        value: device.humidity,
        threshold: device.humidity > device.thresholds.humidity.max ? device.thresholds.humidity.max : device.thresholds.humidity.min,
        message: `Humidity ${device.humidity > device.thresholds.humidity.max ? 'exceeded' : 'below'} threshold: ${device.humidity}% ${device.humidity > device.thresholds.humidity.max ? '>' : '<'} ${device.humidity > device.thresholds.humidity.max ? device.thresholds.humidity.max : device.thresholds.humidity.min}%`,
        createdAt: now,
        acknowledged: false
      });
    }

    // Check wind speed
    if (device.windSpeed < device.thresholds.windSpeed.min || device.windSpeed > device.thresholds.windSpeed.max) {
      newAlerts.push({
        id: `alert_${Date.now()}_wind_${device.id}`,
        deviceId: device.id,
        deviceName: device.name,
        type: 'windSpeed',
        value: device.windSpeed,
        threshold: device.windSpeed > device.thresholds.windSpeed.max ? device.thresholds.windSpeed.max : device.thresholds.windSpeed.min,
        message: `Wind speed ${device.windSpeed > device.thresholds.windSpeed.max ? 'exceeded' : 'below'} threshold: ${device.windSpeed} m/s ${device.windSpeed > device.thresholds.windSpeed.max ? '>' : '<'} ${device.windSpeed > device.thresholds.windSpeed.max ? device.thresholds.windSpeed.max : device.thresholds.windSpeed.min} m/s`,
        createdAt: now,
        acknowledged: false
      });
    }

    // Check gas level
    if (device.gasLevel < device.thresholds.gasLevel.min || device.gasLevel > device.thresholds.gasLevel.max) {
      newAlerts.push({
        id: `alert_${Date.now()}_gas_${device.id}`,
        deviceId: device.id,
        deviceName: device.name,
        type: 'gasLevel',
        value: device.gasLevel,
        threshold: device.gasLevel > device.thresholds.gasLevel.max ? device.thresholds.gasLevel.max : device.thresholds.gasLevel.min,
        message: `Gas level ${device.gasLevel > device.thresholds.gasLevel.max ? 'exceeded' : 'below'} threshold: ${device.gasLevel} ppm ${device.gasLevel > device.thresholds.gasLevel.max ? '>' : '<'} ${device.gasLevel > device.thresholds.gasLevel.max ? device.thresholds.gasLevel.max : device.thresholds.gasLevel.min} ppm`,
        createdAt: now,
        acknowledged: false
      });
    }

    return newAlerts;
  }, []);

  // Acknowledge alert
  const acknowledgeAlert = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, acknowledged: true, acknowledgedAt: new Date() }
        : alert
    ));
  }, []);

  // Simulate real-time data updates and threshold monitoring
  useEffect(() => {
    setLoading(false);

    const updateInterval = setInterval(() => {
      setDevices(prevDevices => {
        const updatedDevices = prevDevices.map(device => {
          if (device.status === 'online') {
            // Generate more realistic sensor data with some variation
            const newDevice = {
              ...device,
              temperature: Math.round((device.temperature + (Math.random() - 0.5) * 4) * 10) / 10,
              humidity: Math.max(0, Math.min(100, device.humidity + (Math.random() - 0.5) * 10)),
              windSpeed: Math.max(0, Math.round((device.windSpeed + (Math.random() - 0.5) * 6) * 10) / 10),
              gasLevel: Math.max(0, device.gasLevel + Math.round((Math.random() - 0.5) * 50)),
              lastUpdated: new Date()
            };

            // Check for threshold violations and generate alerts
            const newAlerts = checkThresholds(newDevice);
            if (newAlerts.length > 0) {
              setAlerts(prev => {
                // Avoid duplicate alerts for the same device and type within 30 seconds
                const recentAlerts = prev.filter(alert => 
                  alert.deviceId === device.id && 
                  (Date.now() - alert.createdAt.getTime()) < 30000
                );
                
                const filteredNewAlerts = newAlerts.filter(newAlert => 
                  !recentAlerts.some(recent => 
                    recent.type === newAlert.type && recent.deviceId === newAlert.deviceId
                  )
                );

                return [...prev, ...filteredNewAlerts];
              });
            }

            return newDevice;
          }
          return device;
        });

        return updatedDevices;
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(updateInterval);
  }, [checkThresholds]);

  return {
    devices,
    alerts,
    loading,
    addDevice,
    removeDevice,
    updateDevice,
    acknowledgeAlert
  };
}
