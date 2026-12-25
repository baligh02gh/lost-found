import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { Item } from '@/types';

const STORAGE_KEY = 'lost-found/items';

const STARTER_ITEMS: Item[] = [
  { id: '1', title: 'Blue water bottle', place: 'Library, 2nd floor', claimed: false },
  { id: '2', title: 'Student card', place: 'Cafeteria', claimed: false },
  { id: '3', title: 'USB-C charger', place: 'Room B12', claimed: true },
];

type NewItem = Omit<Item, 'id' | 'claimed'>;

type ItemsContextValue = {
  items: Item[];
  loaded: boolean;
  storageError: string | null;
  addItem: (data: NewItem) => void;
  toggleClaimed: (id: string) => void;
  removeItem: (id: string) => void;
};

const ItemsContext = createContext<ItemsContextValue | null>(null);

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadItems() {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        const savedItems: unknown = json ? JSON.parse(json) : STARTER_ITEMS;
        if (!Array.isArray(savedItems) || !savedItems.every(isItem)) {
          throw new Error('Saved item data is invalid.');
        }
        if (active) {
          setItems(savedItems);
          setLoaded(true);
        }
      } catch (error) {
        if (active) {
          setStorageError(`Unable to load saved items: ${getErrorMessage(error)}`);
        }
      }
    }

    void loadItems();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;

    async function saveItems() {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        setStorageError(null);
      } catch (error) {
        setStorageError(`Unable to save items: ${getErrorMessage(error)}`);
      }
    }

    void saveItems();
  }, [items, loaded]);

  function addItem(data: NewItem) {
    const newItem: Item = { id: Date.now().toString(), claimed: false, ...data };
    setItems((current) => [newItem, ...current]);
  }

  function toggleClaimed(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, claimed: !item.claimed } : item)),
    );
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <ItemsContext.Provider
      value={{ items, loaded, storageError, addItem, toggleClaimed, removeItem }}
    >
      {children}
    </ItemsContext.Provider>
  );
}

function isItem(value: unknown): value is Item {
  if (typeof value !== 'object' || value === null) return false;

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'place' in value &&
    typeof value.place === 'string' &&
    'claimed' in value &&
    typeof value.claimed === 'boolean' &&
    (!('photoUri' in value) || typeof value.photoUri === 'string') &&
    (!('latitude' in value) || typeof value.latitude === 'number') &&
    (!('longitude' in value) || typeof value.longitude === 'number')
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Please try again.';
}

export function useItems() {
  const context = useContext(ItemsContext);
  if (!context) {
    throw new Error('useItems() must be used inside <ItemsProvider>');
  }
  return context;
}
