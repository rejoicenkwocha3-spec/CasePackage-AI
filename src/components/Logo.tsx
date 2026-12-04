export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M8 14c0-3 2-5 5-5h12c3 0 4 1 6 3l2 2c1 1 2 2 4 2h14c3 0 5 2 5 5v8H8V14z" fill="#5B3DF5" />
      <path d="M6 56 10 28c.4-2 2-3.500 4-3.500h42c2.500 0 4 2 3.500 4.400L55 52c-.5 2.500-2.500 4-5 4H6z" fill="#fff" />
      <path d="M10 53 14 31c.3-1.500 1.500-2.500 3-2.500h38c1.800 0 3 1.500 2.700 3.200L53 50c-.3 1.800-1.700 3-3.500 3H10z" fill="#12132E" />
      <path d="M33 33.500c.6 4.500 2.200 6.500 7 7-4.800.6-6.400 2.600-7 7-.6-4.400-2.200-6.400-7-7 4.800-.5 6.400-2.500 7-7z" fill="#fff" />
    </svg>
  );
}
export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark />
      <span className={`text-[22px] font-semibold tracking-tight ${dark ? "text-white" : "text-black"}`}>CasePackage<span className="text-[#8F7BFF]"> AI</span></span>
    </span>
  );
}
