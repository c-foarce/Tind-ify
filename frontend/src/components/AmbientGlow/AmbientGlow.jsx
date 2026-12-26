
import { useEffect, useState } from 'react';
import styles from '../CardSwiper/CardSwiper.module.css';
import clsx from 'clsx';

function AmbientGlow({ artwork, trackKey }) {
  const [layers, setLayers] = useState(() => ({
    current: { artwork, trackKey },
    previous: null,
  }));

  const [isIncomingVisible, setIsIncomingVisible] = useState(true);

  useEffect(() => {
    setLayers((previousLayers) => {
      if (
        previousLayers.current.trackKey === trackKey &&
        previousLayers.current.artwork === artwork
      ) {
        return previousLayers;
      }

      return {
        current: { artwork, trackKey },
        previous: previousLayers.current,
      };
    });

    setIsIncomingVisible(false);

    const animationFrame = requestAnimationFrame(() => {
      setIsIncomingVisible(true);
    });

    const timeoutId = setTimeout(() => {
      setLayers((previousLayers) => ({
        ...previousLayers,
        previous: null,
      }));
    }, 650);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(timeoutId);
    };
  }, [artwork, trackKey]);

  return (
    <>
      {layers.previous && (
        <img
          key={`${layers.previous.trackKey}-${layers.previous.artwork}`}
          src={layers.previous.artwork}
          alt=""
          className={clsx(
            styles.ambientGlow,
            styles.ambientGlowOutgoing
          )}
          aria-hidden="true"
        />
      )}

      <img
        key={`${layers.current.trackKey}-${layers.current.artwork}`}
        src={layers.current.artwork}
        alt=""
        className={clsx(
          styles.ambientGlow,
          styles.ambientGlowIncoming,
          isIncomingVisible && styles.ambientGlowVisible
        )}
        aria-hidden="true"
      />
    </>
  );
}

export default AmbientGlow;
