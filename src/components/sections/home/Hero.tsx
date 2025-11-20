'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles, Star } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number; delay: number }>>(
    []
  );

  useEffect(() => {
    setIsVisible(true);

    // Generate floating hearts
    const heartElements = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setHearts(heartElements);
  }, []);

  const scrollToMemories = () => {
    const element = document.getElementById('memories');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2025&auto=format&fit=crop"
          alt="Romantic sunset background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-background/60" />
      </div>

      {/* Floating Hearts Animation */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute pointer-events-none z-10"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart
            className="w-4 h-4 text-primary/30 animate-pulse"
            style={{
              animation: `float 6s ease-in-out infinite ${heart.delay}s, pulse 2s ease-in-out infinite ${heart.delay}s`,
            }}
          />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-20 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Sparkle Icon */}
          <div
            className={`inline-flex items-center justify-center w-16 h-16 mb-8 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
          >
            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          </div>

          {/* Main Heading */}
          <h1
            className={`text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span className="block text-foreground mb-2">
              <span data-editable="greeting">Happy Birthday</span>
            </span>
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
              <span data-editable="name">Saida</span>
            </span>
          </h1>

          {/* Love Message */}
          <div
            className={`max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-relaxed mb-6">
              <span data-editable="message">
                To the most beautiful soul who fills my world with endless joy, laughter, and love.
                Today we celebrate not just your birthday, but the incredible person you are.
              </span>
            </p>

            <div className="flex items-center justify-center gap-2 text-primary">
              <Heart className="w-5 h-5 fill-current animate-pulse" />
              <span className="text-base font-medium">
                <span data-editable="signature">Forever yours</span>
              </span>
              <Heart className="w-5 h-5 fill-current animate-pulse" />
            </div>
          </div>

          {/* Action Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Button
              onClick={scrollToMemories}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Star className="w-5 h-5 mr-2" />
              <span data-editable="cta-primary">See Our Memories</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/gallery')}
              className="border-primary/30 text-foreground hover:bg-primary/5 px-8 py-6 text-lg font-medium rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              <Heart className="w-5 h-5 mr-2" />
              <span data-editable="cta-secondary">Photo Gallery</span>
            </Button>
          </div>

          {/* Decorative Elements */}
          <div
            className={`mt-16 flex items-center justify-center gap-4 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(5deg);
          }
          50% {
            transform: translateY(-20px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(-5deg);
          }
        }
      `}</style>
    </section>
  );
}
