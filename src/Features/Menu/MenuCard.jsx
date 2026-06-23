import React from 'react'


function MenuCard({ details }) {
    const { name, price, description, image } = details

    return (
        <div className='h-70 rounded-xl overflow-hidden bg-rose-950 shadow hover:shadow-2xl transition shadow-olive-950 cursor-pointer hover:scale-102'>
            <img src={image} className='h-6/10 w-full object-cover' />
            <div className='p-2 text-rose-300'>
                <h1 className='text-xl'>{name}</h1>
                <h1 className='text-xl'>{price}</h1>
                <h2>{description}</h2>
            </div>
        </div>
    )
}

export default MenuCard