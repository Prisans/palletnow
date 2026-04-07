const API_URL = '/api/cms/products';

export const fetchProducts = async(page = 1) =>{
    try{
        const response = await fetch(`${API_URL}?page=${page}`,{
            headers: {
                'x-internal-call': 'true'
            }
        });
        const data = await response.json();
        return data;
    } catch(error){
        console.error("Error fetching products:",error);
        throw error;
    }
};
