
import { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
    className?: string;
    reverse?: boolean;
    pauseOnHover?: boolean;
    children: React.ReactNode;
    vertical?: boolean;
    repeat?: number;
}

export function Marquee({
    className,
    reverse = false,
    pauseOnHover = false,
    children,
    vertical = false,
    repeat = 2,
    dir="ltr",
    ...props
}: MarqueeProps) {
    return (
        <div
            {...props}
            className={cn(
                "group flex overflow-hidden gap-(--gap) [--duration:40s] [--gap:1rem]",
                vertical
                    ? "flex-col"
                    : "ltr:flex-row rtl:flex-row-reverse",
                pauseOnHover && "pause-on-hover",
                className
            )}
        >
            <style>
                {`
                    @keyframes marquee {
                        from {
                            transform: translateX(0);
                        }
                        to {
                            transform: translateX(calc(-100% - var(--gap)));
                        }
                    }

                    .animate-marquee {
                        animation: marquee var(--duration) linear infinite;
                    }

                    .animate-reverse {
                        animation-direction: reverse;
                    }

                    .pause-on-hover:hover .animate-marquee {
                        animation-play-state: paused;
                    }
                `}
            </style>

            {Array.from({ length: repeat }).map((_, i) => (
                <div
                    key={i}
                    aria-hidden={i !== 0}
                    className={cn(
                        "flex shrink-0 gap-(--gap)",
                        vertical ? "flex-col" : "flex-row",
                        "animate-marquee",
                        reverse && "animate-reverse"
                    )}
                >
                    {children}
                </div>
            ))}
        </div>
    );
}
