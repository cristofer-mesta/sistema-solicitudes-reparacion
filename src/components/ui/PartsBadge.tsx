interface PartsBadgeProps {
  partsExtra: boolean;
  className?: string;
}

/** Indica si el servicio o paquete requiere pagar alguna pieza aparte. */
export function PartsBadge({ partsExtra, className = "" }: PartsBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-extrabold leading-none sm:text-xs ${
        partsExtra
          ? "bg-warn-soft text-warn-ink"
          : "bg-accent-soft text-accent-ink"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-current"
      />
      {partsExtra ? "Pieza aparte" : "Sin piezas aparte"}
    </span>
  );
}
