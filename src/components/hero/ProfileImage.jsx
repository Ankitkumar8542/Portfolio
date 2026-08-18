import { useState } from 'react';
import profileImage from '../../assets/images/profile/ankit-kumar.jpg';

export function ProfileImage({ className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-surface2 font-mono text-4xl text-text-muted ${className}`}
        role="img"
        aria-label="Ankit Kumar"
      >
        AK
      </div>
    );
  }

  return (
    <img
      src={profileImage}
      alt="Ankit Kumar — Java Backend Developer"
      width="520"
      height="620"
      loading="eager"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
