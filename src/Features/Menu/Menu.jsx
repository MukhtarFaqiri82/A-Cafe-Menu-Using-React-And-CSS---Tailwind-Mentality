import React from 'react'
import MenuCard from './MenuCard'
import useItems from '../Shared/Store/useItems'
function Menu() {
    const { items } = useItems()
    return (
        <div className='h-full w-full p-10 grid grid-cols-4 overflow-auto gap-3'>
            {items.map((item) => {
                return <MenuCard details={item} />
            })}
        </div>
    )
}

export default Menu