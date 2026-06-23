import React from 'react'
import { MdDelete } from "react-icons/md"
import useItems from "../Shared/Store/useItems"
function MangerTable() {
    const { items , deleteItem } = useItems()
    return (
        <div className='h-2/3 bg-rose-400 rounded-xl p-4 overflow-scroll'>
            <table className='w-full rounded-xl overflow-hidden' >
                <tr className='h-10 bg-rose-700 rounded-xl'>
                    <th>NO</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Description</th>
                    <th>Image</th>
                    <th>More</th>
                </tr>
                {items.map((item, i) => {
                    return (
                        <tr className='h-9 bg-rose-500 border-t'>
                            <td>{i + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                            <td>{item.description}</td>
                            <td className='flex justify-center items-center p-1'>
                                <img className='w-20 h-20 rounded-xl' src={item.image} alt="" />
                            </td>
                            <td>
                                <button onClick={() => {
                                    deleteItem(i)
                                }} className='hover:bg-blue-500 rounded-full cursor-pointer p-1'>
                                    <MdDelete size={30} />
                                </button>
                            </td>
                        </tr>
                    )
                })}
            </table>
        </div>
    )
}

export default MangerTable