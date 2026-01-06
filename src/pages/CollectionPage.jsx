import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Collectioncard from '../components/Collectioncard'
import { clearCOllection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
    const collection = useSelector((state) => state.collection.items)
    const dispatch = useDispatch()
    const clearCollection = () => {
        dispatch(clearCOllection())
    }
    return (
        <div className="bg-gray-900 min-h-screen px-6 py-10">
            {collection.length > 0 ? <div className='flex justify-between'>
                <h2 className='text-xl font-medium font-semibold text-center p-5'>
                    Your Collection </h2>
                <button onClick={() => {
                    clearCollection()
                }} className='bg-red-600 active:scale-95 cursor-pointer px-4  text-base rounded font-medium'>Clear Collection</button>

            </div> :   <h2 className='text-xl font-medium font-semibold text-center p-5'>
                    Your Collection Is Empty </h2>}


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {collection.map((item, idx) => (
                    <Collectioncard key={idx} item={item} />
                ))}
            </div>
        </div>
    )
}

export default CollectionPage
