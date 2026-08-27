'use client';

import React, { useState } from 'react';
import { CartItem } from '@/types';
import { IconX, IconTrash, IconLock, IconCheck, IconShirt } from '@tabler/icons-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onUpdateQty,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'idle' | 'processing' | 'success'>('idle');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 200;
  const shippingRemaining = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleSimulateCheckout = () => {
    setCheckoutStep('processing');
    setTimeout(() => {
      setCheckoutStep('success');
    }, 1400);
  };

  const handleReset = () => {
    setCheckoutStep('idle');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md h-full bg-zinc-950/95 border-l border-white/10 shadow-2xl flex flex-col z-10 text-white animate-slide-in-right">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <IconShirt size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">KIT BAG</h2>
              <p className="text-xs text-zinc-400">
                {items.length} {items.length === 1 ? 'item' : 'items'} in your allocation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Free Shipping Tier Progress */}
        <div className="p-4 bg-zinc-900/60 border-b border-white/5">
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span className="text-zinc-300">
              {shippingRemaining === 0
                ? '✨ Unlocked Worldwide Express Shipping'
                : `Add $${shippingRemaining} for Free Express Shipping`}
            </span>
            <span className="text-emerald-400 font-mono">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {checkoutStep === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                <IconCheck size={32} />
              </div>
              <h3 className="text-lg font-bold">MATCHDAY ALLOCATION RESERVED</h3>
              <p className="text-xs text-zinc-400 mt-2 max-w-xs leading-relaxed">
                Your custom edition has been queued in the Bursa workshop. Order reference{' '}
                <span className="font-mono text-emerald-400">#CRV-94820</span>.
              </p>
              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-left w-full space-y-1 font-mono text-zinc-300">
                <div className="flex justify-between">
                  <span>Batch Status:</span>
                  <span className="text-emerald-400">Hand-Numbered</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Dispatch:</span>
                  <span>48 Hours</span>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="mt-8 btn-island-primary w-full justify-center"
              >
                Return to Pitch
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 py-12">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-zinc-600">
                <IconShirt size={32} />
              </div>
              <p className="text-sm font-medium text-zinc-300">Your kit bag is empty</p>
              <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                Select your edition from Capsule 001 and wear the belief.
              </p>
              <button
                onClick={onClose}
                className="mt-6 btn-island-secondary text-xs"
              >
                Explore Jerseys
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex gap-4"
              >
                <div
                  className="w-16 h-20 rounded-xl flex items-center justify-center p-2 shrink-0"
                  style={{ background: item.product.colorway.secondary }}
                >
                  <IconShirt size={28} style={{ color: item.product.colorway.accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold truncate">{item.product.name}</h4>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-zinc-500 hover:text-red-400 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <IconTrash size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-zinc-300">
                      Size: {item.size}
                    </span>
                    {item.customName && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30">
                        {item.customName} #{item.customNumber || '10'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 bg-black/40 rounded-lg px-2 py-1 border border-white/5">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="text-xs font-bold text-zinc-400 hover:text-white px-1"
                      >
                        -
                      </button>
                      <span className="text-xs font-mono">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="text-xs font-bold text-zinc-400 hover:text-white px-1"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-bold font-mono">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Action */}
        {items.length > 0 && checkoutStep !== 'success' && (
          <div className="p-6 border-t border-white/10 bg-zinc-950/90 space-y-4">
            <div className="space-y-1.5 text-xs text-zinc-400 font-mono">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white font-bold">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Worldwide Tracked Shipping</span>
                <span>{shippingRemaining === 0 ? 'FREE' : '$15'}</span>
              </div>
              <div className="flex justify-between text-sm text-white font-bold pt-2 border-t border-white/10">
                <span>Total Due</span>
                <span>${subtotal + (shippingRemaining === 0 ? 0 : 15)}</span>
              </div>
            </div>

            <button
              disabled={checkoutStep === 'processing'}
              onClick={handleSimulateCheckout}
              className="w-full btn-island-primary justify-center text-sm"
            >
              {checkoutStep === 'processing' ? (
                <span>Securing Allocation...</span>
              ) : (
                <span className="flex items-center gap-2">
                  <IconLock size={16} /> Complete Reservation
                </span>
              )}
            </button>

            <p className="text-[10px] text-center text-zinc-500">
              Prototype Store · Encrypted checkout stub · Free 30-day match returns
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
