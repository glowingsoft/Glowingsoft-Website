'use client';
import './loader.css';

export default function LoadingScreen2() {
  return (
    <div className="z-50 flex min-h-screen w-full items-center justify-center overflow-hidden bg-background">
      <div className="flex flex-col items-center gap-6">
        <div className="loading-wave">
          <div className="loading-bar"></div>
          <div className="loading-bar"></div>
          <div className="loading-bar"></div>
          <div className="loading-bar"></div>
        </div>
      </div>
    </div>
  );
}
