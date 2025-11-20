'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Heart, Sparkles, Calendar, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 bg-gradient-to-br from-background via-muted/30 to-accent/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-accent animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              <span data-editable="sectionLabel">Our Love Story</span>
            </span>
            <Heart className="w-6 h-6 text-accent animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="title">About My Beautiful</span>{' '}
            <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              <span data-editable="name">Saida</span>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Every day with you feels like a celebration. Today, on your special day, I want the
              whole world to know how extraordinary you are.
            </span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop&crop=face"
                alt="Beautiful woman"
                className="w-full h-[500px] md:h-[600px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              <div className="absolute top-4 right-4">
                <Sparkles className="w-8 h-8 text-white/80 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">
                    <span data-editable="whyTitle">Why You're Special</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable="whyContent">
                      Your smile lights up every room you enter. Your kindness touches everyone you
                      meet. Your strength inspires me every single day. You are not just my wife,
                      you are my best friend, my greatest love, and my forever adventure.
                    </span>
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">
                    <span data-editable="dreamTitle">Our Dreams Together</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable="dreamContent">
                      Every sunrise with you feels like a new beginning. Every sunset reminds me how
                      blessed I am to call you mine. Together, we've built a love that grows
                      stronger with each passing day, and I can't wait to see what beautiful moments
                      await us.
                    </span>
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">
                    <span data-editable="todayTitle">Today & Always</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable="todayContent">
                      On this special day, I want you to know that my love for you knows no bounds.
                      You deserve all the happiness in the world, and I promise to spend every day
                      making sure you feel as loved and cherished as you truly are.
                    </span>
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="text-center">
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light text-foreground leading-relaxed mb-8">
              <span data-editable="quote">
                "In you, I've found the love of my life and my closest, truest friend. Happy
                Birthday, my beautiful Saida."
              </span>
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
              <Heart className="w-6 h-6 text-accent animate-pulse" />
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
