'use client';

import React from 'react';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Heart className="h-8 w-8 text-primary fill-primary animate-pulse" />
                <div className="absolute inset-0 h-8 w-8 text-primary/20 fill-primary/20 animate-ping" />
              </div>
              <div className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                <span data-editable="brandName">For My Beloved Saida</span>
              </div>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              <span data-editable="footerDescription">
                A celebration of love, memories, and the beautiful journey we share together. Every
                moment with you is a gift that fills my heart with endless joy.
              </span>
            </p>

            <div className="flex space-x-4">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:scale-110"
              >
                <Heart className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Our Story */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">
              <span data-editable="storyTitle">Our Story</span>
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#hero"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="storyLink1">How We Met</span>
                </a>
              </li>
              <li>
                <a
                  href="#memories"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="storyLink2">Our Memories</span>
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="storyLink3">Photo Gallery</span>
                </a>
              </li>
              <li>
                <a
                  href="#wishes"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="storyLink4">Birthday Wishes</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Special Moments */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">
              <span data-editable="momentsTitle">Special Moments</span>
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#anniversary"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="momentLink1">Our Anniversary</span>
                </a>
              </li>
              <li>
                <a
                  href="#travels"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="momentLink2">Adventures Together</span>
                </a>
              </li>
              <li>
                <a
                  href="#milestones"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="momentLink3">Milestones</span>
                </a>
              </li>
              <li>
                <a
                  href="#future"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline decoration-primary decoration-2 underline-offset-4"
                >
                  <span data-editable="momentLink4">Our Future</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-border" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Heart className="h-4 w-4 text-primary fill-primary" />
            <span className="text-sm">
              <span data-editable="copyright">
                © {currentYear} Made with endless love for Saida
              </span>
            </span>
          </div>

          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <a href="#privacy" className="hover:text-primary transition-colors duration-200">
              <span data-editable="privacyLink">Privacy</span>
            </a>
            <a href="#terms" className="hover:text-primary transition-colors duration-200">
              <span data-editable="termsLink">Terms</span>
            </a>
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span data-editable="location">In Our Hearts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      {/* Floating Hearts Animation */}
      <div className="absolute top-8 left-8 opacity-10">
        <Heart
          className="h-6 w-6 text-primary fill-primary animate-bounce"
          style={{ animationDelay: '0s' }}
        />
      </div>
      <div className="absolute top-16 right-12 opacity-10">
        <Heart
          className="h-4 w-4 text-primary fill-primary animate-bounce"
          style={{ animationDelay: '1s' }}
        />
      </div>
      <div className="absolute top-12 right-32 opacity-10">
        <Heart
          className="h-5 w-5 text-primary fill-primary animate-bounce"
          style={{ animationDelay: '2s' }}
        />
      </div>
    </section>
  );
}
