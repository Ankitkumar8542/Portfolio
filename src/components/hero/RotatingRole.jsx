import { useEffect, useState } from 'react';
import { developer } from '../../data/developer';

const TYPE_SPEED = 55;
const DELETE_SPEED = 30;
const HOLD_TIME = 1400;

export function RotatingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState('typing'); // typing | holding | deleting

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setText(developer.roles[0]);
      return undefined;
    }

    const currentRole = developer.roles[roleIndex];
    let timeout;

    if (phase === 'typing') {
      if (text.length < currentRole.length) {
        timeout = setTimeout(() => setText(currentRole.slice(0, text.length + 1)), TYPE_SPEED);
      } else {
        timeout = setTimeout(() => setPhase('holding'), HOLD_TIME);
      }
    } else if (phase === 'holding') {
      timeout = setTimeout(() => setPhase('deleting'), HOLD_TIME);
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(currentRole.slice(0, text.length - 1)), DELETE_SPEED);
      } else {
        setRoleIndex((prev) => (prev + 1) % developer.roles.length);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, roleIndex]);

  return (
    <span className="font-mono text-accent-green">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-blink bg-accent-green align-middle" style={{ height: '1em' }} />
    </span>
  );
}
