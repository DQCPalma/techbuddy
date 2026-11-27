/**
 * Classes for the "this is where to click" ring. Only applied when the
 * learner asked for help (see `sim.isActive`). Use on the target element:
 *   className={cn('...', sim.isActive(id) && HIGHLIGHT)}
 */
export const HIGHLIGHT = 'relative z-20 ring-[3px] ring-orange-500 ring-offset-1 ring-offset-white rounded-md animate-sim-pulse';
