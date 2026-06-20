import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PlaceableItemType =
  | 'foldingChair'
  | 'picnicMat'
  | 'fairyLights'
  | 'stone'

export interface PlaceableItem {
  id: string
  type: PlaceableItemType
  position: [number, number, number]
  rotation: [number, number, number]
  scale?: number
}

interface CampfireState {
  fireIntensity: number
  isSoundOn: boolean
  isInsideTent: boolean
  placeableItems: PlaceableItem[]
  addWood: () => void
  decreaseFire: (delta: number) => void
  toggleSound: () => void
  toggleInsideTent: () => void
  addItem: (item: PlaceableItem) => void
  removeItem: (id: string) => void
  updateItemPosition: (id: string, position: [number, number, number]) => void
  updateItemRotation: (id: string, rotation: [number, number, number]) => void
  resetItems: () => void
}

const defaultItems: PlaceableItem[] = [
  {
    id: 'chair-1',
    type: 'foldingChair',
    position: [-2.5, 0, 1.5],
    rotation: [0, 0.5, 0],
  },
  {
    id: 'chair-2',
    type: 'foldingChair',
    position: [2.5, 0, 1.5],
    rotation: [0, -0.5, 0],
  },
  {
    id: 'picnic-mat-1',
    type: 'picnicMat',
    position: [0, 0.02, -2.5],
    rotation: [0, 0, 0],
  },
  {
    id: 'fairy-lights-1',
    type: 'fairyLights',
    position: [0, 2.5, 0],
    rotation: [0, 0, 0],
  },
]

export const useCampfireStore = create<CampfireState>()(
  persist(
    (set) => ({
      fireIntensity: 70,
      isSoundOn: true,
      isInsideTent: false,
      placeableItems: defaultItems,
      addWood: () =>
        set((state) => ({
          fireIntensity: Math.min(100, state.fireIntensity + 35),
        })),
      decreaseFire: (delta) =>
        set((state) => ({
          fireIntensity: Math.max(5, state.fireIntensity - delta),
        })),
      toggleSound: () =>
        set((state) => ({
          isSoundOn: !state.isSoundOn,
        })),
      toggleInsideTent: () =>
        set((state) => ({
          isInsideTent: !state.isInsideTent,
        })),
      addItem: (item) =>
        set((state) => ({
          placeableItems: [...state.placeableItems, item],
        })),
      removeItem: (id) =>
        set((state) => ({
          placeableItems: state.placeableItems.filter((item) => item.id !== id),
        })),
      updateItemPosition: (id, position) =>
        set((state) => ({
          placeableItems: state.placeableItems.map((item) =>
            item.id === id ? { ...item, position } : item
          ),
        })),
      updateItemRotation: (id, rotation) =>
        set((state) => ({
          placeableItems: state.placeableItems.map((item) =>
            item.id === id ? { ...item, rotation } : item
          ),
        })),
      resetItems: () =>
        set(() => ({
          placeableItems: defaultItems,
        })),
    }),
    {
      name: 'campfire-storage',
      partialize: (state) => ({
        fireIntensity: state.fireIntensity,
        isSoundOn: state.isSoundOn,
        placeableItems: state.placeableItems,
      }),
    }
  )
)
