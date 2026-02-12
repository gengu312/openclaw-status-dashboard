import { useState, useEffect, useRef } from 'react';

interface UseCountUpOptions {
  duration?: number;
  decimals?: number;
  startOnMount?: boolean;
}

export function useCountUp(
  end: number,
  options: UseCountUpOptions = {}
) {
  const { duration = 1000, decimals = 0, startOnMount = true } = options;
  const [value, setValue] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!startOnMount) return;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      
      // Easing function (easeOutQuart)
      const eased = 1 - Math.pow(1 - progress, 4);
      
      const currentValue = eased * end;
      setValue(Number(currentValue.toFixed(decimals)));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setIsComplete(true);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [end, duration, decimals, startOnMount]);

  const reset = () => {
    startTimeRef.current = null;
    setValue(0);
    setIsComplete(false);
  };

  const restart = () => {
    reset();
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame((timestamp) => {
      startTimeRef.current = timestamp;
      const animate = (t: number) => {
        const progress = Math.min((t - startTimeRef.current!) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const currentValue = eased * end;
        setValue(Number(currentValue.toFixed(decimals)));
        
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(animate);
        } else {
          setIsComplete(true);
        }
      };
      rafRef.current = requestAnimationFrame(animate);
    });
  };

  return { value, isComplete, reset, restart };
}
