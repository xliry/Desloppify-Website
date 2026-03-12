import React, { useEffect, useRef } from 'react';
import rough from 'roughjs/bin/rough';
import { Options } from 'roughjs/bin/core';

interface SketchyBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: Options;
}

export const SketchyBox: React.FC<SketchyBoxProps> = ({ children, className = '', options, ...props }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const draw = () => {
      const svg = svgRef.current;
      const container = containerRef.current;
      if (!svg || !container) return;

      // Önceki çizimi temizle
      while (svg.firstChild) {
        svg.removeChild(svg.firstChild);
      }

      const rc = rough.svg(svg);
      const rect = container.getBoundingClientRect();
      
      const defaultOptions: Options = {
        roughness: 1.5,
        stroke: '#334155', // slate-700
        strokeWidth: 2,
        fill: 'rgba(0,0,0,0)',
        ...options
      };

      const node = rc.rectangle(2, 2, rect.width - 4, rect.height - 4, defaultOptions);
      svg.appendChild(node);
    };

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(draw);
    });

    resizeObserver.observe(containerRef.current);
    draw();

    return () => resizeObserver.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(options)]); // Options değiştiğinde yeniden çiz

  return (
    <div ref={containerRef} className={`relative ${className}`} {...props}>
      <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
