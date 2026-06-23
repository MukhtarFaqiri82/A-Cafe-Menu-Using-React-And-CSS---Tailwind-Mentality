import { create } from 'zustand'

const initial = [
    {
        name: 'Espresso',
        image: " /images/Car1.jpg",
        description: "Tasty",
        price: 60
    },
    {
        name: 'Bagalava',
        image: " /images/Car2.jpg",
        description: "Super",
        price: 200
    },
]
const useItems = create((set) => ({
    items: initial,
    newItem: (newObj) => set((state) => ({
        items: [...state.items, newObj]
    })),
    deleteItem: (index) => set((state) => {
        let allItems = [...state.items]
        allItems.splice(index, 1)

        return { items: allItems }
    })
}))

export default useItems