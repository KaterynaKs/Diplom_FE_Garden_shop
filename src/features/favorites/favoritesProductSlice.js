import { createSlice } from '@reduxjs/toolkit';

const selectedProductSlice = createSlice({
name: 'favorites',
initialState: {
items: [],
},
reducers: {
// Пока пусто
},
});


export default selectedProductSlice.reducer;