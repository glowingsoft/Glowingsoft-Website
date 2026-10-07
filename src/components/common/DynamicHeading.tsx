import React, { useEffect, useRef, useState } from 'react';

interface DynamicHeadingProps {
  text: string;
  className?: string;
  underlineClassName?: string;
  tag?: keyof JSX.IntrinsicElements;
  strokeWidth?: string;
  strokeColor?: string;
  underlineOffset?: string;
  animationDuration?: string;
  curveIntensity?: number;
}

const DynamicHeading = ({
  text,
  className = '',
  underlineClassName = '',
  tag = 'h2',
  strokeWidth = '3',
  strokeColor = '#ffffff',
  underlineOffset = '4px',
  animationDuration = '0.6s',
  curveIntensity = 0.1,
}: DynamicHeadingProps) => {
  const textRef = useRef<HTMLElement | null>(null);
  const [textWidth, setTextWidth] = useState(0);

  useEffect(() => {
    if (textRef.current) {
      setTextWidth(textRef.current.offsetWidth);
    }
  }, [text]);

  // Handle responsive updates
  useEffect(() => {
    const handleResize = () => {
      if (textRef.current) {
        setTextWidth(textRef.current.offsetWidth);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Use React.createElement for dynamic tag

  // Calculate curve points based on text width
  const curveHeight = textWidth * curveIntensity;
  const svgHeight = Math.max(20, curveHeight + 10);

  // Create curved path (starts low, curves UP in middle, ends low - like an arch)
  const curvePath = `M 0,${svgHeight / 2 + curveHeight / 2} Q ${textWidth / 2},${svgHeight / 2 - curveHeight / 2} ${textWidth},${svgHeight / 2 + curveHeight / 2}`;

  return (
    <div className="relative inline-block">
      {React.createElement(
        tag,
        {
          ref: textRef,
          className: `relative z-10 ${className}`,
        },
        text
      )}
      {textWidth > 0 && (
        <>
          <svg
            className={`dynamic-heading-underline absolute left-0 ${underlineClassName}`}
            style={{
              top: `calc(100% + ${underlineOffset} - 13px)`, // reduce gap by subtracting extra px
              width: `${textWidth}px`,
              height: `${svgHeight}px`,
            }}
            viewBox={`0 0 ${textWidth} ${svgHeight}`}
          >
            <path
              className={`dynamic-heading-path drawLine-${text.replace(/\s+/g, '-').toLowerCase()}`}
              d={curvePath}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              data-dasharray={textWidth * 1.2}
              data-dashoffset={textWidth * 1.2}
              data-animation={`drawLine-${text.replace(/\s+/g, '-').toLowerCase()} ${animationDuration} ease-out forwards`}
            />
          </svg>
          <style>
            {`
              @keyframes drawLine-${text.replace(/\s+/g, '-').toLowerCase()} {
                to {
                  stroke-dashoffset: 0;
                }
              }
            `}
          </style>
        </>
      )}
    </div>
  );
};

export default DynamicHeading;
