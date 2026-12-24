type Props = { className?: string };

const Svg = ({ className = "size-4", children }: Props & { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);

export const PinIcon = (p: Props) => <Svg {...p}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></Svg>;
export const BedIcon = (p: Props) => <Svg {...p}><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11h.01" /></Svg>;
export const BathIcon = (p: Props) => <Svg {...p}><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" /></Svg>;
export const AreaIcon = (p: Props) => <Svg {...p}><path d="M5 5h14v14H5zM3 3h4v4H3zM17 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4z" /></Svg>;
export const HomeIcon = (p: Props) => <Svg {...p}><path d="m3 11 9-7 9 7M5 10v10h14V10M10 20v-6h4v6" /></Svg>;
