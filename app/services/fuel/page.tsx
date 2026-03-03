'use client';

import React, { useState } from 'react';
import LocationPicker from '@/components/LocationPicker';
import { Fuel, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function FuelDeliveryPage() {
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState<{ lat: number; lng: number; address?: string } | null>(null);
  const [fuelType, setFuelType] = useState<'petrol' | 'diesel'>('petrol');
  const [quantity, setQuantity] = useState(10);

  const handleLocationSelect = (lat: number, lng: number, address?: string) => {
    setLocation({ lat, lng, address });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Fuel className="text-orange-500" />
            Fuel Delivery Request
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              <span className={`text-sm font-medium ${step >= s ? 'text-blue-600' : 'text-slate-500'}`}>
                {s === 1 ? 'Location' : s === 2 ? 'Details' : 'Confirm'}
              </span>
              {s < 3 && <div className="w-12 h-px bg-slate-200 mx-2" />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-2">Where do you need fuel?</h2>
                <p className="text-slate-600 mb-4">Select your location on the map or use your current GPS position.</p>
                <LocationPicker onLocationSelect={handleLocationSelect} />
              </div>
              <button
                disabled={!location}
                onClick={() => setStep(2)}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Details
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold mb-4">Fuel Details</h2>
              
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Fuel Type</span>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <button
                      onClick={() => setFuelType('petrol')}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        fuelType === 'petrol' ? 'border-blue-600 bg-blue-50' : 'border-slate-100'
                      }`}
                    >
                      <p className="font-bold">Petrol</p>
                      <p className="text-xs text-slate-500">Unleaded</p>
                    </button>
                    <button
                      onClick={() => setFuelType('diesel')}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        fuelType === 'diesel' ? 'border-blue-600 bg-blue-50' : 'border-slate-100'
                      }`}
                    >
                      <p className="font-bold">Diesel</p>
                      <p className="text-xs text-slate-500">Low Sulphur</p>
                    </button>
                  </div>
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Quantity (Litres)</span>
                  <div className="flex items-center gap-4 mt-2">
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="flex-grow h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <span className="text-xl font-bold w-16 text-center">{quantity}L</span>
                  </div>
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 btn-secondary">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 btn-primary">Review Order</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold mb-4">Confirm Order</h2>
              <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Service</span>
                  <span className="font-semibold">Fuel Delivery</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Fuel Type</span>
                  <span className="font-semibold capitalize">{fuelType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Quantity</span>
                  <span className="font-semibold">{quantity} Litres</span>
                </div>
                <div className="border-t pt-3">
                  <p className="text-xs text-slate-500 mb-1">Delivery Address</p>
                  <p className="text-sm font-medium">{location?.address}</p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(2)} className="flex-1 btn-secondary">Back</button>
                <button className="flex-1 btn-primary">Place Order</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
