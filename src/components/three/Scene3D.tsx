import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { DigitalUniverse } from './DigitalUniverse';
import { attachSceneListeners } from './scrollState';
import {
  SceneErrorBoundary,
  WebGLFallback,
  isWebGLAvailable,
} from './SceneErrorBoundary';

export default function Scene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const [supported, setSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setSupported(isWebGLAvailable());
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    const detach = attachSceneListeners();
    return () => {
      window.removeEventListener('resize', check);
      detach();
    };
  }, []);

  if (!supported) {
    return <WebGLFallback />;
  }

  return (
    <SceneErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <Canvas
          camera={{ fov: 46, near: 0.1, far: 80, position: [0, 0.35, 8.6] }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
          }}
        >
          <DigitalUniverse isMobile={isMobile} reducedMotion={reducedMotion} />
        </Canvas>
        {/* Subtle readability vignette so foreground typography stays razor-sharp */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,8,8,0.16)_0%,rgba(8,8,8,0.58)_100%)]" />
      </div>
    </SceneErrorBoundary>
  );
}
