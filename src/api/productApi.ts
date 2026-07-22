import {api} from './authApi';


export const fetchProducts=async()=>{
  
    try{
        const response=await api.get('/products')
        return response.data;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }


}

export const fetchProductById=async(id: number)=>{

    try{
        const response =await api.get(`/products/${id}`)
        return response.data;
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
}