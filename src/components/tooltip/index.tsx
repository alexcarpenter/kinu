import type {JSX} from 'preact';
import type {
  TooltipOwnProps,
  TooltipTriggerOwnProps,
  TooltipContentOwnProps,
} from './types';
import './style.css';

export function Tooltip({
  children,
  ...props
}: TooltipOwnProps & JSX.IntrinsicElements['span']) {
  return (
    <span k="tooltip" {...props}>
      {children}
    </span>
  );
}

export function TooltipTrigger({
  children,
  ...props
}: TooltipTriggerOwnProps & JSX.IntrinsicElements['span']) {
  return (
    <span k="tooltip-trigger" {...props}>
      {children}
    </span>
  );
}

export function TooltipContent({
  children,
  side,
  ...props
}: TooltipContentOwnProps & JSX.IntrinsicElements['span']) {
  return (
    <span k="tooltip-content" role="tooltip" side={side} {...props}>
      {children}
    </span>
  );
}
