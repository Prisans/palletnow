import axios from 'axios';

const API_URL = '/proxy-api/cms/products';

export const fetchProducts = async(page = 1) =>{
    try{
        const response = await axios.get(`${API_URL}?page=${page}`);
        return response.data;
    } catch(error){
        console.error("Error fetching products:",error);
        throw error;
    }
};
