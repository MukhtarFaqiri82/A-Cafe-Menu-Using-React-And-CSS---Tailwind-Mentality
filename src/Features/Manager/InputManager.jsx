import React from 'react'

function InputManager({ name, type, placeholder, register, required }) {
    return (
        <div className='bg-rose-300 h-full w-full flex justify-center items-center p-2 rounded-xl'>
            <label>{name}</label>
            <input {...register(name.toLowerCase(), { required: required })} type={type} className='w-8/10 outline-none ml-4' placeholder={placeholder} />
        </div>
    )
}

export default InputManager