import type { IconNode } from 'lucide';
import { createElement, type CSSProperties } from 'react';
import { classNames } from '../class-names';
import styles from './icon.module.css';

interface IconProps {
  node: IconNode;
  size?: number | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}

/**
 * Draws an icon in thin lines. Every line has a length of 1, so that any icon can be drawn stroke by
 * stroke. It is always beside words that say the same, so a screen reader skips it.
 */
export function Icon({ node, size = 20, className, style, ...rest }: IconProps) {
  return (
    <svg
      {...rest}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={classNames(styles.icon, className)}
      style={style}
    >
      {node.map(([tag, attributes], index) =>
        createElement(tag, { ...attributes, pathLength: 1, key: index }),
      )}
    </svg>
  );
}
