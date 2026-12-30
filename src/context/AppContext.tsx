'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { BookingPrefill, CartItem, DialogId, FuelType } from '@/types';

interface SelectedVehicle {
  brand: string;
  model: string;
  fuel: FuelType;
}

interface AppContextValue {
  activeCity: string;
  setActiveCity: (city: string) => void;
  selectedVehicle: SelectedVehicle;
  setSelectedVehicle: (vehicle: SelectedVehicle) => void;
  cart: readonly CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  cartTotal: number;
  activeDialog: DialogId | null;
  bookingPrefill: BookingPrefill;
  openBooking: (prefill?: BookingPrefill) => void;
  openBookingFromCart: () => void;
  openDialog: (id: DialogId) => void;
  closeDialog: () => void;
  announce: (text: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeCity, setActiveCityState] = useState<string>('Gurugram');
  const [selectedVehicle, setSelectedVehicle] = useState<SelectedVehicle>({
    brand: 'Hyundai',
    model: 'Creta',
    fuel: 'Petrol',
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeDialog, setActiveDialog] = useState<DialogId | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});
  const [liveMessage, setLiveMessage] = useState<string>('');
  const timerRef = useRef<number | null>(null);

  const announce = useCallback((text: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setLiveMessage('');
    timerRef.current = window.setTimeout(() => setLiveMessage(text), 80);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const setActiveCity = useCallback(
    (city: string) => {
      setActiveCityState(city);
      announce(`${city} selected as your service area.`);
    },
    [announce]
  );

  const addToCart = useCallback(
    (item: CartItem) => {
      setCart((prev) => {
        if (prev.some((existing) => existing.id === item.id)) return prev;
        return [...prev, item];
      });
      announce(`${item.name} added to your quote list.`);
    },
    [announce]
  );

  const removeFromCart = useCallback(
    (id: string) => {
      setCart((prev) => prev.filter((item) => item.id !== id));
      announce('Item removed from quote list.');
    },
    [announce]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const isInCart = useCallback((id: string) => cart.some((item) => item.id === id), [cart]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice, 0),
    [cart]
  );

  const openBooking = useCallback((prefill: BookingPrefill = {}) => {
    setBookingPrefill(prefill);
    setActiveDialog('booking');
  }, []);

  const openBookingFromCart = useCallback(() => {
    if (cart.length === 0) {
      setBookingPrefill({
        brand: selectedVehicle.brand,
        model: selectedVehicle.model,
        fuel: selectedVehicle.fuel,
      });
      setActiveDialog('booking');
      return;
    }

    const requiresWorkshop = cart.some((i) => i.mode === 'workshop');
    setBookingPrefill({
      brand: selectedVehicle.brand,
      model: selectedVehicle.model,
      fuel: selectedVehicle.fuel,
      mode: requiresWorkshop ? 'workshop' : 'doorstep',
      packageName:
        cart.length === 1 ? cart[0]!.name : `${cart.length} Selected Services`,
      packageTime: requiresWorkshop ? 'Workshop Bay Scheduled' : 'Doorstep Mobile Van',
      packageItems: cart.map((i) => `${i.name} · ${i.duration}`),
      startStep: 3,
    });
    setActiveDialog('booking');
  }, [cart, selectedVehicle]);

  const openDialog = useCallback((id: DialogId) => {
    setActiveDialog(id);
  }, []);

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      activeCity,
      setActiveCity,
      selectedVehicle,
      setSelectedVehicle,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      cartTotal,
      activeDialog,
      bookingPrefill,
      openBooking,
      openBookingFromCart,
      openDialog,
      closeDialog,
      announce,
    }),
    [
      activeCity,
      setActiveCity,
      selectedVehicle,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      cartTotal,
      activeDialog,
      bookingPrefill,
      openBooking,
      openBookingFromCart,
      openDialog,
      closeDialog,
      announce,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
