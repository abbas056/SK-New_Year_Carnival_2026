import { createContext, useContext } from "react";

export const TabContext = createContext(null);

export function useTab() {
  const value = useContext(TabContext);
  if (!value) {
    throw new Error("useTab must be used inside App");
  }
  return value;
}

export const GiftSubTabContext = createContext(null);

export function useGiftSubTab() {
  const value = useContext(GiftSubTabContext);
  if (!value) {
    throw new Error("useGiftSubTab must be used inside App");
  }
  return value;
}
