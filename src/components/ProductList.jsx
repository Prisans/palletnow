import React, {useState,useEffect } from 'react';
import {DataGrid} from '@mui/x-data-grid';
import { 
    TextField, 
    MenuItem, 
    Select, 
    FormControl, 
    InputLabel, 
    Box, 
    CircularProgress, 
    Typography,
    Button
} from '@mui/material';
import {useNavigate} from 'react-router-dom';
import {fetchProducts} from '../services/api';

const ProductList = () => {
    const [products,setProducts] = useState([]);
    const [total,setTotal] = useState(0);
    const [page,setPage] = useState(1);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);
    const [search,setSearch] = useState('');
    const [category,setCategory] = useState('All');
    const navigate = useNavigate();

    const loadData = async(currentPage) =>{
        setLoading(true);
        setError(null);
        try{
            const data = await fetchProducts(currentPage);
            const fetchedProducts = data.products || [];
            setProducts(fetchedProducts);
            setTotal(data.total || 0);
        } catch(err){
            setError("Failed to fetch products. Please try again later.");
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(page);
    }, [page]);

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name?.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All' || product.category === category;
        return matchesSearch && matchesCategory;
    });

    const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

    const columns = [
        {field: 'id',headerName: 'ID',width: 70 },
        { 
            field: 'image', 
            headerName: 'Image', 
            width: 100,
            renderCell: (params)=>(
                <img 
                    src={params.value || 'https://via.placeholder.com/50'} 
                    alt="product" 
                    style={{ width: '50px', height: '50px', objectFit: 'cover'}} 
                />
            )
        },
        {field: 'name',headerName: 'Product Name',width: 200},
        {field: 'category',headerName: 'Category',width: 130},
        { 
            field: 'price', 
            headerName: 'Price', 
            type: 'number', 
            width: 100,
            valueGetter: (params) => params.row.price
        },
        {
            field: 'action',
            headerName: 'Details',
            width: 120,
            renderCell: (params) => (
                <Button 
                    variant="contained" 
                    size="small" 
                    onClick={() => navigate(`/product/${params.row.id}`,{ state: {product: params.row }})}
                >
                    View
                </Button>
            )
        }
    ];

    if (error) return <Typography color="error">{error}</Typography>;

    return (
        <Box sx={{height: 600,width: '100%',p: 2}}>
            <Typography variant="h4" gutterBottom>Product Catalog</Typography>
            
            <Box sx={{mb: 2,display: 'flex',gap: 2,flexWrap: 'wrap'}}>
                <TextField 
                    label="Search by Name" 
                    variant="outlined" 
                    size="small"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                
                <FormControl variant="outlined" size="small" sx={{minWidth: 120}}>
                    <InputLabel>Category</InputLabel>
                    <Select
                        value={category}
                        onChange={(e)=> setCategory(e.target.value)}
                        label="Category"
                    >
                        {categories.map(cat => (
                            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                    <CircularProgress />
                </Box>
            ):(
                <DataGrid
                    rows={filteredProducts}
                    columns={columns}
                    pagination
                    paginationMode="server"
                    rowCount={total}
                    pageSizeOptions={[10]}
                    paginationModel={{page: page - 1,pageSize: 10}}
                    onPaginationModelChange={(newModel) => setPage(newModel.page + 1)}
                    disableRowSelectionOnClick
                    getRowId={(row) => row._id || row.id || Math.random()}
                />
            )}
        </Box>
    );
};

export default ProductList;
