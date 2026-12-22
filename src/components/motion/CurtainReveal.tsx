import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

export function CurtainReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const [settled, setSettled] = useState(false);

  if (reduced || settled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(0 0 12% 0)', y: 20 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => setSettled(true)}
      className={className}
    >
      {children}
    </motion.div>
  );
}
