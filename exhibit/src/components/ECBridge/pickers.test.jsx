import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EMOTION_HE, COLOR_HE } from '@hermes/core/hebrew';
import { CircularEmotionPicker } from './CircularEmotionPicker';
import { ColorPicker } from '../ColorPicker/ColorPicker';

describe('CircularEmotionPicker', () => {
  it('names all eight emotions in Hebrew and marks the selected one', () => {
    render(<CircularEmotionPicker selected="sad" selectedColor="blue" onChange={() => {}} title="המצב שלך" />);
    for (const name of Object.values(EMOTION_HE)) expect(screen.getByRole('radio', { name })).toBeInTheDocument();
    expect(screen.getByRole('radio', { checked: true })).toHaveAccessibleName('עצב');
    expect(screen.getByText('כחול')).toBeInTheDocument();
  });

  it('is one tab stop, and arrows go around the wheel', () => {
    const onChange = vi.fn();
    render(<CircularEmotionPicker selected="joy" onChange={onChange} />);
    const joy = screen.getByRole('radio', { name: 'שמחה' });
    expect(screen.getAllByRole('radio').filter((r) => r.getAttribute('tabindex') === '0')).toEqual([joy]);
    fireEvent.keyDown(joy, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith('trust');
    fireEvent.keyDown(joy, { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenLastCalledWith('anticipated');
    fireEvent.keyDown(screen.getByRole('radio', { name: 'כעס' }), { key: 'Enter' });
    expect(onChange).toHaveBeenLastCalledWith('angry');
  });
});

describe('ColorPicker', () => {
  it('names all eight colors in Hebrew and reports the English key', () => {
    const onChange = vi.fn();
    render(<ColorPicker value="yellow" onChange={onChange} />);
    for (const name of Object.values(COLOR_HE)) expect(screen.getByRole('button', { name })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'תכלת' }));
    expect(onChange).toHaveBeenCalledWith('aqua');
  });
});
