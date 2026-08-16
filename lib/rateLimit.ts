import { useEffect, useState } from 'react';
import { remaining as getRemaining } from '@/lib/rateLimit';

// inside Sidebar:
const [rem, setRem] = useState(15);
useEffect(() => {
  const interval = setInterval(() => setRem(getRemaining()), 2000);
  setRem(getRemaining());
  return () => clearInterval(interval);
}, []);

// then use `rem` in the badge:
<span className={rem === 0 ? 'text-[#FF0055]' : 'text-[#00FF66]'}>
  {15 - rem}/15 Used
</span>