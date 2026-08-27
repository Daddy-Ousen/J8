'use client';

import React, { useState } from 'react';
import { PitchBackground } from '@/components/pitch/PitchBackground';
import { WanderingBall } from '@/components/pitch/WanderingBall';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { StorySection } from '@/components/sections/StorySection';
import { ProductShowcase } from '@/components/sections/ProductShowcase';
import { FabricAnatomy } from '@/components/sections/FabricAnatomy';
import { RitualWall } from '@/components/sections/RitualWall';
import { GoalLineCta } from '@/components/sections/GoalLineCta';
import { Footer } from '@/components/footer/Footer';
import { CartDrawer } from '@/components/modals/CartDrawer';
import { JerseyCustomizerModal } from '@/components/modals/JerseyCustomizerModal';
import { CartItem, JerseyProduct } from '@/types';
import { JERSEYS } from '@/data/jerseys';

export default function HomePage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'initial-item-1',
      product: JERSEYS[0],
      size: 'L',
      customName: 'ZIDANE',
      customNumber: '10',
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingJersey, setCustomizingJersey] = useState<JerseyProduct | null>(null);

  const handleAddToCart = (jersey: JerseyProduct, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === jersey.id && item.size === size && !item.customName
      );
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          product: jersey,
          size,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleAddCustomJersey = (
    jersey: JerseyProduct,
    size: string,
    customName: string,
    customNumber: string
  ) => {
    setCartItems((prev) => [
      ...prev,
      {
        id: `custom-item-${Date.now()}`,
        product: jersey,
        size,
        customName,
        customNumber,
        quantity: 1,
      },
    ]);
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-amber-400 selection:text-black">
      {/* 1. Scrolling Pitch Canvas Parallax Layers (Grass stripes + Vector markings) */}
      <PitchBackground />

      {/* 2. Wandering Ball Engine (Compositor CSS scroll-timeline + rAF fallback) */}
      <WanderingBall />

      {/* 3. Floating Island Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 4. Page Sections */}
      <main className="relative w-full overflow-hidden">
        {/* Hero: Center Circle */}
        <HeroSection />

        {/* Story: The Midfield Drive */}
        <StorySection />

        {/* Product Showcase: The Penalty Box */}
        <ProductShowcase
          onAddToCart={handleAddToCart}
          onOpenCustomizer={(jersey) => setCustomizingJersey(jersey)}
        />

        {/* Craft & Anatomy: The Penalty Spot */}
        <FabricAnatomy />

        {/* Supporter Rituals: The Stand */}
        <RitualWall />

        {/* Goal Line: Final Whistle CTA */}
        <GoalLineCta />
      </main>

      {/* 5. Footer */}
      <Footer />

      {/* 6. Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onUpdateQty={handleUpdateQty}
      />

      {/* 7. Interactive Jersey Customizer Modal */}
      {customizingJersey && (
        <JerseyCustomizerModal
          isOpen={Boolean(customizingJersey)}
          onClose={() => setCustomizingJersey(null)}
          jersey={customizingJersey}
          onAddCustomJersey={handleAddCustomJersey}
        />
      )}
    </div>
  );
}
