'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface GalleryItem {
  id: number;
  type: 'image' | 'video';
  src: string;
  title: string;
  description: string;
  category: 'memories' | 'love' | 'moments';
}

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState<'all' | 'memories' | 'love' | 'moments'>('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      type: 'image',
      src: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&h=600&fit=crop',
      title: 'Our First Dance',
      description: 'The moment I knew you were my forever',
      category: 'love',
    },
    {
      id: 2,
      type: 'image',
      src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&h=600&fit=crop',
      title: 'Sunset Together',
      description: 'Every sunset is more beautiful with you',
      category: 'moments',
    },
    {
      id: 3,
      type: 'image',
      src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop',
      title: 'Your Beautiful Smile',
      description: 'The smile that lights up my world',
      category: 'love',
    },
    {
      id: 4,
      type: 'image',
      src: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=600&fit=crop',
      title: 'Adventure Together',
      description: 'Every journey is perfect with you by my side',
      category: 'memories',
    },
    {
      id: 5,
      type: 'image',
      src: 'https://images.unsplash.com/photo-1518621012118-1d2cc6b3d49a?w=800&h=600&fit=crop',
      title: 'Quiet Moments',
      description: 'Finding peace in your presence',
      category: 'moments',
    },
    {
      id: 6,
      type: 'image',
      src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop',
      title: 'Celebration of Us',
      description: 'Every day with you is a celebration',
      category: 'memories',
    },
  ];

  const filteredItems =
    filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => (prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]));
  };

  const openLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
    setCurrentIndex(filteredItems.findIndex(i => i.id === item.id));
  };

  const closeLightbox = () => {
    setSelectedItem(null);
    setIsPlaying(false);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    const newIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredItems.length
        : (currentIndex - 1 + filteredItems.length) % filteredItems.length;

    setCurrentIndex(newIndex);
    setSelectedItem(filteredItems[newIndex]);
  };

  const startSlideshow = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (isPlaying && selectedItem) {
      const interval = setInterval(() => {
        navigateLightbox('next');
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, selectedItem, currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;

      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowLeft':
          navigateLightbox('prev');
          break;
        case 'ArrowRight':
          navigateLightbox('next');
          break;
        case ' ':
          e.preventDefault();
          startSlideshow();
          break;
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedItem, currentIndex]);

  return (
    <section id="gallery" className="bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="gallery-title">Our Beautiful Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="gallery-subtitle">
              Every picture tells a story of our love, every moment captured is a treasure of our
              hearts
            </span>
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { key: 'all', label: 'All Memories' },
            { key: 'love', label: 'Love' },
            { key: 'moments', label: 'Special Moments' },
            { key: 'memories', label: 'Adventures' },
          ].map(({ key, label }) => (
            <Button
              key={key}
              onClick={() => setFilter(key as any)}
              variant={filter === key ? 'default' : 'outline'}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                filter === key
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground border-border'
              }`}
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="group relative overflow-hidden bg-card border-border hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer"
              onClick={() => openLightbox(item)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>

                {/* Favorite Button */}
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm hover:bg-white/30"
                  onClick={e => {
                    e.stopPropagation();
                    toggleFavorite(item.id);
                  }}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(item.id) ? 'fill-red-500 text-red-500' : 'text-white'
                    }`}
                  />
                </Button>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full backdrop-blur-sm">
                  {item.category}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative max-w-6xl max-h-[90vh] w-full">
              {/* Close Button */}
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                onClick={closeLightbox}
              >
                <X className="w-5 h-5" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                size="sm"
                variant="ghost"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                onClick={() => navigateLightbox('prev')}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <Button
                size="sm"
                variant="ghost"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                onClick={() => navigateLightbox('next')}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Slideshow Button */}
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 left-4 z-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                onClick={startSlideshow}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>

              {/* Image */}
              <div className="relative">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                />

                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-b-lg">
                  <h3 className="text-2xl font-bold mb-2">{selectedItem.title}</h3>
                  <p className="text-lg opacity-90">{selectedItem.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm opacity-75">
                      {currentIndex + 1} of {filteredItems.length}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                      onClick={e => {
                        e.stopPropagation();
                        toggleFavorite(selectedItem.id);
                      }}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(selectedItem.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-white'
                        }`}
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
