import { Component, type ReactNode } from 'react';

interface State {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<
  { children: ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade to atmospheric CSS/SVG backdrop
  }

  render() {
    if (this.state.hasError) {
      return <WebGLFallback />;
    }
    return this.props.children;
  }
}

export function WebGLFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      <div className="bg-tech-grid absolute inset-0 opacity-45" />
      <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,255,44,0.11)_0%,rgba(184,255,44,0.02)_42%,transparent_72%)] blur-3xl" />
      <svg
        viewBox="0 0 800 800"
        className="animate-orbit-slow absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 text-white/10"
      >
        <circle
          cx="400"
          cy="400"
          r="300"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="6 14"
        />
        <circle
          cx="400"
          cy="400"
          r="210"
          fill="none"
          stroke="#B8FF2C"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="80 280"
        />
      </svg>
    </div>
  );
}

export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}
