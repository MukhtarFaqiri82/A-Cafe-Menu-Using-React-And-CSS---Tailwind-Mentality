import React from 'react'
import ManagerForm from './ManagerForm'
import MangerTable from './MangerTable'

function Manager() {
    return (
        <section className='h-full flex flex-col gap-5 p-4'>
            <ManagerForm />
            <MangerTable />
        </section>
    )
}

export default Manager  