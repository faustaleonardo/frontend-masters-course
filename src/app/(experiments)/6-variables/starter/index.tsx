'use client';

import { distance } from '@/lib/math';
import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';
import s from './styles.module.css';

export default function Page() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    window.addEventListener(
      'mousemove',
      (event) => {
        const mouseX = event.clientX;
        const mouseY = event.clientY;

        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        const centerX = screenWidth / 2;
        const centerY = screenHeight / 2;

        const d = distance(mouseX, mouseY, centerX, centerY);
        const maxDistance = distance(0, 0, centerX, centerY);

        titleRef.current?.style.setProperty(
          '--distance',
          (d / maxDistance).toString(),
        );
      },
      { signal: controller.signal },
    );

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div
      className={cn(
        'w-screen h-screen text-white flex items-center justify-center',
        s.grid,
      )}
    >
      <h1
        ref={titleRef}
        className={cn(
          'uppercase text-[10vh] leading-none relative',
          s['title'],
        )}
      >
        Variables
      </h1>
    </div>
  );
}
