export function SaldoLogo({
  dark = false,
  showSub = true,
}: {
  dark?: boolean;
  showSub?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#d6f398] text-[#122b25] shadow-sm"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M4 17h3l4-9 4 6 5-9M4 21h16" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={`block text-[26px] font-extrabold tracking-[-0.06em] ${
            dark ? "text-[#172b24]" : "text-[#e6efe8]"
          }`}
        >
          saldo<span className="text-[#d6f398]">.</span>
        </span>
        {showSub && (
          <span
            className={`mt-1 block text-[9px] font-bold tracking-[0.13em] uppercase ${
              dark ? "text-[#596b62]" : "text-[#a5beb0]"
            }`}
          >
            CONTROL DE CAJA
          </span>
        )}
      </span>
    </span>
  );
}
