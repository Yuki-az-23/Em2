/**
 * CircularEmotionPicker Component
 *
 * Circular emotion selector with stroked outlines (based on design mockup)
 * Shows emotions arranged in a circle with center display
 */

import React, { useRef } from 'react';
import { he } from '../Wall/labels';
import './CircularEmotionPicker.css';

const EMOTIONS = [
  { name: 'joy', angle: 0, color: 'var(--emotion-joy-yellow)' },
  { name: 'trust', angle: 45, color: 'var(--emotion-trust-lime)' },
  { name: 'feared', angle: 90, color: 'var(--emotion-feared-green)' },
  { name: 'surprised', angle: 135, color: 'var(--emotion-surprised-aqua)' },
  { name: 'sad', angle: 180, color: 'var(--emotion-sad-blue)' },
  { name: 'disgust', angle: 225, color: 'var(--emotion-disgust-pink)' },
  { name: 'angry', angle: 270, color: 'var(--emotion-angry-red)' },
  { name: 'anticipated', angle: 315, color: 'var(--emotion-anticipated-orange)' },
];

const RADIUS = 140; // center to emotion circles
const LABEL_RADIUS = 190; // center to labels, clear of the 24-unit circles
const VIEW = 216; // half the drawing, wide enough for the side labels

/** Point at a wheel angle (0 is the top) and a distance from the center. */
const at = (angle, radius) => {
  const radian = (angle - 90) * (Math.PI / 180);
  return { x: Math.cos(radian) * radius, y: Math.sin(radian) * radius };
};

const STEP = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export const CircularEmotionPicker = ({
  selected,
  onChange,
  selectedColor = 'yellow',
  className = '',
  title = 'Your ECBridge',
}) => {
  const items = useRef([]);
  const current = EMOTIONS.findIndex((e) => e.name === selected);

  // One tab stop for the wheel; arrows go around it, like a radio group.
  const onKeyDown = (event, index) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      onChange(EMOTIONS[index].name);
    } else if (STEP[event.key]) {
      event.preventDefault();
      const next = (index + STEP[event.key] + EMOTIONS.length) % EMOTIONS.length;
      onChange(EMOTIONS[next].name);
      items.current[next]?.focus();
    }
  };

  return (
    <div className={`circular-emotion-picker ${className}`}>
      <svg
        className="circular-emotion-picker__svg"
        viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}
        role="radiogroup"
        aria-label={title}
      >
        {EMOTIONS.map((emotion, index) => {
          const pos = at(emotion.angle, RADIUS);
          const labelPos = at(emotion.angle, LABEL_RADIUS);
          const isSelected = index === current;

          return (
            <g
              key={emotion.name}
              ref={(node) => { items.current[index] = node; }}
              className="circular-emotion-picker__emotion"
              role="radio"
              aria-checked={isSelected}
              aria-label={he.emotion(emotion.name)}
              tabIndex={index === Math.max(current, 0) ? 0 : -1}
              onClick={() => onChange(emotion.name)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r="24"
                fill={isSelected ? emotion.color : 'transparent'}
                stroke={emotion.color}
                strokeWidth={isSelected ? '3' : '2'}
                className="circular-emotion-picker__circle"
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="circular-emotion-picker__label"
                fill="var(--color-gray-900)"
                fontWeight={isSelected ? '700' : '600'}
              >
                {he.emotion(emotion.name)}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Center display */}
      <div className="circular-emotion-picker__center">
        <div className="circular-emotion-picker__center-title">{title}</div>
        <div className="circular-emotion-picker__center-value">
          <span className="circular-emotion-picker__center-emotion">
            {he.emotion(selected)}
          </span>
          <span className="circular-emotion-picker__center-plus">+</span>
          <span className="circular-emotion-picker__center-color">
            {he.color(selectedColor)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CircularEmotionPicker;
