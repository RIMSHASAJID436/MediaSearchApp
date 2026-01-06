import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from 'react-toastify';


const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || []
}
const collectionSlice = createSlice({
    name: 'collection',
    initialState,
    reducers: {
        addCOllection: (state, action) => {
            const alreadyExist = state.items.find(
                item => item.id == action.payload.id
            )
            if (!alreadyExist) {
                state.items.push(action.payload);
                localStorage.setItem('collection', JSON.stringify(state.items))

            }
        },
        removeCOllection: (state, action) => {
            console.log('remo');
            
            state.items = state.items.filter(
                item => item.id !== action.payload
            )
            localStorage.setItem('collection',JSON.stringify(state.items))

        },
        clearCOllection: (state, action) => {
            state.items = []
            localStorage.removeItem('collection')
        },
        addedToast: () => {
            toast.success('Added To Collection!', {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Zoom,
            });
        },
        removeToast: () => {
            toast.error('Removed From Collection!', {
                position: "top-center",
                autoClose: 2,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Zoom,
            });
        }
    }
})
export const { addCOllection,removeToast, removeCOllection, addedToast, clearCOllection } = collectionSlice.actions;
export default collectionSlice.reducer;