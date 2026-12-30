"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getCompatiblePackages,
  getPreferredEquipment,
  getQuoteItem,
  isCompatible,
} from "@/lib/catalog";
import type { EquipmentId, QuoteKind } from "@/types/catalog";

interface QuoteState {
  equipment: EquipmentId | null;
  kind: QuoteKind;
  itemId: string | null;
  /** Cambia cuando se pide cotizar una tarjeta para disparar el scroll al cotizador. */
  scrollToken: number;
}

interface QuoteContextValue extends QuoteState {
  selectEquipment: (equipment: EquipmentId) => void;
  selectKind: (kind: QuoteKind) => void;
  selectItem: (itemId: string | null) => void;
  requestQuote: (kind: QuoteKind, itemId: string) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

const initialState: QuoteState = {
  equipment: null,
  kind: "service",
  itemId: null,
  scrollToken: 0,
};

/**
 * Estado compartido de la cotización. Permite que una tarjeta de servicio o paquete
 * preseleccione una opción y lleve al usuario al cotizador.
 */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuoteState>(initialState);

  const selectEquipment = useCallback((equipment: EquipmentId) => {
    setState((previous) => {
      const kind =
        previous.kind === "package" &&
        getCompatiblePackages(equipment).length === 0
          ? "service"
          : previous.kind;

      const currentItem = previous.itemId
        ? getQuoteItem(kind, previous.itemId)
        : undefined;
      const itemId =
        currentItem && isCompatible(currentItem, equipment)
          ? previous.itemId
          : null;

      return { ...previous, equipment, kind, itemId };
    });
  }, []);

  const selectKind = useCallback((kind: QuoteKind) => {
    setState((previous) => ({ ...previous, kind, itemId: null }));
  }, []);

  const selectItem = useCallback((itemId: string | null) => {
    setState((previous) => ({ ...previous, itemId }));
  }, []);

  const requestQuote = useCallback((kind: QuoteKind, itemId: string) => {
    const item = getQuoteItem(kind, itemId);
    if (!item || item.equipment.length === 0) return;

    setState((previous) => {
      const equipment =
        previous.equipment && isCompatible(item, previous.equipment)
          ? previous.equipment
          : getPreferredEquipment(item);

      return {
        equipment,
        kind,
        itemId,
        scrollToken: previous.scrollToken + 1,
      };
    });
  }, []);

  const value = useMemo<QuoteContextValue>(
    () => ({
      ...state,
      selectEquipment,
      selectKind,
      selectItem,
      requestQuote,
    }),
    [state, selectEquipment, selectKind, selectItem, requestQuote],
  );

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
}

export function useQuote(): QuoteContextValue {
  const context = useContext(QuoteContext);

  if (!context) {
    throw new Error("useQuote debe usarse dentro de QuoteProvider.");
  }

  return context;
}
