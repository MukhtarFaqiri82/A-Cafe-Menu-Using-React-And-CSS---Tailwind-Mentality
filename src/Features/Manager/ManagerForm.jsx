import React from 'react'
import InputManager from './InputManager'
import { useForm } from 'react-hook-form'
import { MdPriceChange } from 'react-icons/md'
import useItems from '../Shared/Store/useItems'


function ManagerForm() {
  const { register, getValues, reset, handleSubmit } = useForm()
  const { newItem } = useItems()
  const resetForm = () => {
    reset({
      name: '',
      price: '',
      image: '',
      description: ''
    })
  }
  const submit = (formData) => {
    try {
      let fileURL = URL.createObjectURL(formData?.image[0] ? formData.image[0] : {})
      formData.image = fileURL
      newItem(formData)
      resetForm()
    }
    catch {
      newItem(formData)
      resetForm()
    }
  }
  return (
    <div className='h-1/3 bg-rose-400 rounded-xl gap-1 grid grid-cols-2 grid-rows-3 p-5'>
      <InputManager register={register} required={true} name={'Name'} type={'text'} placeholder={"Write The Name Of The Item"} />
      <InputManager register={register} name={'Price'} type={'Number'} placeholder={"Write The Price Of The Item"} />
      <InputManager register={register} name={'Description'} type={'text'} placeholder={"Write The Description Of The Item"} />
      <InputManager register={register} name={'Image'} type={'file'} placeholder={"Write The Image's Address Of The Item"} />

      <div></div>

      <div className='justify-end flex px-10 gap-1'>
        <button className='bg-slate-700 flex justify-center items-center cursor-pointer text-white p-3 rounded-xl hover:bg-slate-600' onClick={resetForm}>Reset</button>
        <button className='bg-rose-700 flex justify-center items-center cursor-pointer text-white p-3 rounded-xl hover:bg-rose-600' onClick={handleSubmit(submit)} >Submit</button>
      </div>
    </div>
  )
}

export default ManagerForm