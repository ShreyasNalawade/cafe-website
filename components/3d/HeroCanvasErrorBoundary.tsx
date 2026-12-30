'use client';

import { Component, type ReactNode } from 'react';

interface HeroCanvasErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  onError?: () => void;
}

interface HeroCanvasErrorBoundaryState {
  hasError: boolean;
}

export class HeroCanvasErrorBoundary extends Component<
  HeroCanvasErrorBoundaryProps,
  HeroCanvasErrorBoundaryState
> {
  constructor(props: HeroCanvasErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): HeroCanvasErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

/**
 * Checks whether WebGL initializes cleanly and immediately releases the probe context.
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    const available = Boolean(context);
    if (context && 'getExtension' in context) {
      context.getExtension('WEBGL_lose_context')?.loseContext();
    }
    return available;
  } catch {
    return false;
  }
}
