import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProducts } from '../api/productApi';

export const getProducts = createAsyncThunk(
    'get/products',
    async (_,{rejectWithValue})=>{
        try{
            const response=await fetchProducts();
            return response;

        }
        catch (error) {
            return rejectWithValue(error);
        }

    }
);

interface ProductState{
    items: any[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
    items:[],
    loading:false,
    error:null
};

const productSlice=createSlice({
   name:'products',
   initialState,
   reducers:{},
   extraReducers:(builder)=>{
     builder
     .addCase(getProducts.pending,(state)=>{
        state.loading=true;
        state.error=null;
     })
     .addCase(getProducts.fulfilled,(state,action)=>{
        state.items=action.payload.products;
        state.loading=false;
        state.error=null;
     })
     .addCase(getProducts.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload as string;
     })

   }





});


export default productSlice.reducer;