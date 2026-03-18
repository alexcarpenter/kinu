import type {JSX} from 'preact';
import type {RequiredChildrenProps} from '../../types/component-props';

export interface TooltipOwnProps extends RequiredChildrenProps {}

export interface TooltipTriggerOwnProps {}

export interface TooltipContentOwnProps {
  /**
   * The direction the tooltip should open towards.
   * @default "top"
   */
  side?: 'top' | 'bottom' | 'left' | 'right' | null;
}

export type TooltipProps = TooltipOwnProps &
  Omit<JSX.IntrinsicElements['span'], keyof TooltipOwnProps>;

export type TooltipTriggerProps = TooltipTriggerOwnProps &
  JSX.IntrinsicElements['span'];

export type TooltipContentProps = TooltipContentOwnProps &
  Omit<JSX.IntrinsicElements['span'], keyof TooltipContentOwnProps>;
