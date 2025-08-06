"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Device } from "@/types/device";

interface AddDeviceDialogProps {
  onAddDevice: (device: Omit<Device, 'id' | 'lastUpdated'>) => void;
}

export function AddDeviceDialog({ onAddDevice }: AddDeviceDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    latitude: "",
    longitude: "",
    status: "online" as "online" | "offline",
    temperature: "",
    humidity: "",
    windSpeed: "",
    gasLevel: "",
    tempMin: "",
    tempMax: "",
    humidityMin: "",
    humidityMax: "",
    windMin: "",
    windMax: "",
    gasMin: "",
    gasMax: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.latitude || !formData.longitude) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newDevice: Omit<Device, 'id' | 'lastUpdated'> = {
      name: formData.name,
      latitude: parseFloat(formData.latitude),
      longitude: parseFloat(formData.longitude),
      status: formData.status,
      temperature: parseFloat(formData.temperature) || 0,
      humidity: parseFloat(formData.humidity) || 0,
      windSpeed: parseFloat(formData.windSpeed) || 0,
      gasLevel: parseFloat(formData.gasLevel) || 0,
      thresholds: {
        temperature: {
          min: parseFloat(formData.tempMin) || -10,
          max: parseFloat(formData.tempMax) || 50
        },
        humidity: {
          min: parseFloat(formData.humidityMin) || 0,
          max: parseFloat(formData.humidityMax) || 100
        },
        windSpeed: {
          min: parseFloat(formData.windMin) || 0,
          max: parseFloat(formData.windMax) || 30
        },
        gasLevel: {
          min: parseFloat(formData.gasMin) || 0,
          max: parseFloat(formData.gasMax) || 1000
        }
      }
    };

    onAddDevice(newDevice);
    setOpen(false);
    setFormData({
      name: "",
      latitude: "",
      longitude: "",
      status: "online",
      temperature: "",
      humidity: "",
      windSpeed: "",
      gasLevel: "",
      tempMin: "",
      tempMax: "",
      humidityMin: "",
      humidityMax: "",
      windMin: "",
      windMax: "",
      gasMin: "",
      gasMax: ""
    });

    toast({
      title: "Success",
      description: "Device added successfully",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Device
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Device</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Device Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter device name"
                required
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value: "online" | "offline") => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="latitude">Latitude *</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                placeholder="40.7128"
                required
              />
            </div>
            <div>
              <Label htmlFor="longitude">Longitude *</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                placeholder="-74.0060"
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Initial Sensor Values</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="temperature">Temperature (°C)</Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  value={formData.temperature}
                  onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                  placeholder="25.0"
                />
              </div>
              <div>
                <Label htmlFor="humidity">Humidity (%)</Label>
                <Input
                  id="humidity"
                  type="number"
                  value={formData.humidity}
                  onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
                  placeholder="60"
                />
              </div>
              <div>
                <Label htmlFor="windSpeed">Wind Speed (m/s)</Label>
                <Input
                  id="windSpeed"
                  type="number"
                  step="0.1"
                  value={formData.windSpeed}
                  onChange={(e) => setFormData({ ...formData, windSpeed: e.target.value })}
                  placeholder="5.0"
                />
              </div>
              <div>
                <Label htmlFor="gasLevel">Gas Level (ppm)</Label>
                <Input
                  id="gasLevel"
                  type="number"
                  value={formData.gasLevel}
                  onChange={(e) => setFormData({ ...formData, gasLevel: e.target.value })}
                  placeholder="100"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Threshold Settings</h3>
            <div className="grid grid-cols-4 gap-2">
              <div>
                <Label htmlFor="tempMin">Temp Min</Label>
                <Input
                  id="tempMin"
                  type="number"
                  value={formData.tempMin}
                  onChange={(e) => setFormData({ ...formData, tempMin: e.target.value })}
                  placeholder="-10"
                />
              </div>
              <div>
                <Label htmlFor="tempMax">Temp Max</Label>
                <Input
                  id="tempMax"
                  type="number"
                  value={formData.tempMax}
                  onChange={(e) => setFormData({ ...formData, tempMax: e.target.value })}
                  placeholder="50"
                />
              </div>
              <div>
                <Label htmlFor="humidityMin">Humidity Min</Label>
                <Input
                  id="humidityMin"
                  type="number"
                  value={formData.humidityMin}
                  onChange={(e) => setFormData({ ...formData, humidityMin: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="humidityMax">Humidity Max</Label>
                <Input
                  id="humidityMax"
                  type="number"
                  value={formData.humidityMax}
                  onChange={(e) => setFormData({ ...formData, humidityMax: e.target.value })}
                  placeholder="100"
                />
              </div>
              <div>
                <Label htmlFor="windMin">Wind Min</Label>
                <Input
                  id="windMin"
                  type="number"
                  value={formData.windMin}
                  onChange={(e) => setFormData({ ...formData, windMin: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="windMax">Wind Max</Label>
                <Input
                  id="windMax"
                  type="number"
                  value={formData.windMax}
                  onChange={(e) => setFormData({ ...formData, windMax: e.target.value })}
                  placeholder="30"
                />
              </div>
              <div>
                <Label htmlFor="gasMin">Gas Min</Label>
                <Input
                  id="gasMin"
                  type="number"
                  value={formData.gasMin}
                  onChange={(e) => setFormData({ ...formData, gasMin: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="gasMax">Gas Max</Label>
                <Input
                  id="gasMax"
                  type="number"
                  value={formData.gasMax}
                  onChange={(e) => setFormData({ ...formData, gasMax: e.target.value })}
                  placeholder="1000"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Device</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
