'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface Slide {
  src: string;
  title: string;
  description: string;
}

const defaultSlides: Slide[] = [
  {
    src: '/images/seafood.jpg',
    title: 'Welcome back to FoodCS',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Turpis morbi pulvinar venenatis non.',
  },
  {
    src: '/images/pasta.jpg',
    title: 'Enjoy all you can Eat',
    description: 'A single stop for food & care innovation',
  },
  {
    src: '/images/shawarma.jpg',
    title: 'Wet your buds',
    description: 'A single stop for food & care innovation',
  },
  {
    src: '/images/foodcs-logo.png',
    title: 'Wet your buds',
    description: 'A single stop for food & care innovation',
  },
  {
    src: '/images/foodcs-logo.png',
    title: 'Wet your buds',
    description: 'A single stop for food & care innovation',
  },
];

export default function AuthCarousel({
  slides = defaultSlides,
  interval = 3000,
}: {
  slides?: Slide[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(id);
  }, [slides.length, interval]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl">
      <Image
        src={slides[index].src}
        alt={slides[index].title}
        fill
        className="object-cover transition-opacity duration-700"
        priority
      />

      <div className="absolute inset-0 bg-[#161924]/80" />

      <div className="relative z-10 flex flex-col justify-end h-full p-6 text-white">
        <h2 className="text-2xl font-bold mb-1 text-center">
          {slides[index].title}
        </h2>
        <p className="text-sm text-center text-white/90">
          {slides[index].description}
        </p>

        <div className="flex justify-center gap-2 mt-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-colors ${
                i === index ? 'bg-white' : 'bg-gray-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
