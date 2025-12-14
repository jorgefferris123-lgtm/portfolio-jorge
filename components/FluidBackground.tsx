/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const FluidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#F9F7F2]">
      {/* Subtle Paper Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" 
           style={{ 
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
           }} 
      />
      
      {/* Decorative gradient orb for subtle warmth */}
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#800020] opacity-[0.03] rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#d4c5b0] opacity-[0.1] rounded-full blur-[100px]" />
    </div>
  );
};

export default FluidBackground;