'use client';

import React from 'react';

export function Preloader() {
  // Intentionally non-blocking so SSR & above-the-fold hero render immediately at t=0.
  return null;
}
