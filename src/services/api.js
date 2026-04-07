import axios from 'axios';

const API_URL = '/cms/products';

export const fetchProducts = async(page = 1) =>{
    try{
        const response = await axios.get(`${API_URL}?page=${page}`,{
            headers: {
                'x-internal-call': 'true'
            }
        });
        return response.data;
    } catch(error){
        console.error("Error fetching products:",error);
        throw error;
    }
};
