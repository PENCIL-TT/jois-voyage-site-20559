import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { cn } from "@/lib/utils";

/** Extra props to control direction + snap */
type Direction = "vertical" | "horizontal";
type SnapType = "mandatory" | "proximity";
type SnapAlign = "start" | "center" | "end" | "none";

interface ScrollAreaProps
  extends React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root> {
  /** Scroll direction (default: vertical) */
  direction?: Direction;
  /** Enable CSS scroll-snap (default: false) */
  snap?: boolean;
  /** Snap options (only used when snap=true) */
  snapType?: SnapType;
  /** Where each child should snap (default: start). Use "none" to disable per-child snap classes */
  snapAlign?: SnapAlign;
  /** If true, converts vertical wheel to horizontal scroll when direction='horizontal' (default: true) */
  wheelToHorizontal?: boolean;
  /** Extra class for the inner wrapper that holds your children (flex row/col) */
  contentClassName?: string;
  /** When true, add `flex-none` to children in horizontal mode so panels don’t shrink (default: true) */
  lockHorizontalPanels?: boolean;
}

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  ScrollAreaProps
>(
  (
    {
      className,
      children,
      direction = "vertical",
      snap = false,
      snapType = "mandatory",
      snapAlign = "start",
      wheelToHorizontal = true,
      contentClassName,
      lockHorizontalPanels = true,
      ...props
    },
    ref
  ) => {
    const viewportRef = React.useRef<HTMLDivElement | null>(null);

    // Map vertical wheel to horizontal scrolling on desktop
    React.useEffect(() => {
      if (direction !== "horizontal" || !wheelToHorizontal) return;
      const el = viewportRef.current;
      if (!el) return;

      const onWheel = (e: WheelEvent) => {
        // If horizontal overflow doesn't exist, do nothing
        if (el.scrollWidth <= el.clientWidth) return;

        const dominantDelta =
          Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;

        if (dominantDelta === 0) return;

        // Only intercept when vertical is dominant to avoid breaking native horizontal input
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();

          // Normalize delta modes: 0=pixels, 1=lines, 2=pages
          let delta = dominantDelta;
          if (e.deltaMode === 1) delta *= 40;
          else if (e.deltaMode === 2) delta *= el.clientWidth;

          el.scrollTo({ left: el.scrollLeft + delta, behavior: "smooth" });
        }
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    }, [direction, wheelToHorizontal]);

    const isHorizontal = direction === "horizontal";

    // Viewport overflow + snap on the viewport
    const viewportClasses = cn(
      "h-full w-full rounded-[inherit]",
      isHorizontal
        ? "overflow-x-auto overflow-y-hidden"
        : "overflow-y-auto overflow-x-hidden",
      snap &&
        (isHorizontal
          ? `snap-x snap-${snapType}`
          : `snap-y snap-${snapType}`)
    );

    // Map snapAlign → tailwind class
    const snapAlignClass =
      snap && snapAlign !== "none"
        ? `snap-${snapAlign}`
        : undefined;

    // Enhance children: add snap alignment & flex-none (to avoid shrinking in horizontal)
    const enhancedChildren = React.useMemo(() => {
      const addClasses = (child: React.ReactNode) => {
        if (!React.isValidElement(child)) return child;

        const extra = cn(
          snapAlignClass,
          isHorizontal && lockHorizontalPanels && "flex-none"
        );

        // Merge className safely
        const prev = (child.props as any)?.className || "";
        const merged = cn(prev, extra);

        // Only clone if we actually add something
        if (!extra) return child;

        return React.cloneElement(child as React.ReactElement, {
          className: merged,
        });
      };

      // We wrap the children in an inner flex container; the *direct* children of this wrapper
      // are enhanced for snap alignment & flex-none
      return React.Children.map(children, addClasses);
    }, [children, isHorizontal, lockHorizontalPanels, snapAlignClass]);

    // Inner wrapper lays out children left→right (horizontal) or top→bottom (vertical)
    const contentWrapperClasses = cn(
      isHorizontal ? "flex flex-row items-stretch" : "flex flex-col",
      contentClassName
    );

    return (
      <ScrollAreaPrimitive.Root
        ref={ref}
        className={cn("relative overflow-hidden", className)}
        {...props}
      >
        <ScrollAreaPrimitive.Viewport ref={viewportRef} className={viewportClasses}>
          <div className={contentWrapperClasses}>{enhancedChildren}</div>
        </ScrollAreaPrimitive.Viewport>

        {/* Render matching scrollbar(s) */}
        <ScrollBar orientation={isHorizontal ? "horizontal" : "vertical"} />
        <ScrollAreaPrimitive.Corner />
      </ScrollAreaPrimitive.Root>
    );
  }
);
ScrollArea.displayName = "ScrollArea";

/** Unchanged, supports either orientation */
const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <ScrollAreaPrimitive.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
      orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
      className
    )}
    {...props}
  >
    <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
  </ScrollAreaPrimitive.ScrollAreaScrollbar>
));
ScrollBar.displayName = "ScrollBar";

export { ScrollArea, ScrollBar };
