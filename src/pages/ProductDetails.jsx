import React from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {Box,Typography,Button,Card,CardMedia,CardContent,Grid} from '@mui/material';

const ProductDetails = () =>{
    const location = useLocation();
    const navigate = useNavigate();
    const {product} = location.state || {};

    if(!product){
        return (
            <Box sx={{p:3}}>
                <Typography variant="h5">Product not found</Typography>
                <Button onClick={()=>navigate('/')}>Back to Catalog</Button>
            </Box>
        );
    }

    return (
        <Box sx={{p:3}}>
            <Button variant="outlined" onClick={()=>navigate('/')} sx={{mb:2}}>
                Back to Catalog
            </Button>
            <Card sx={{maxWidth: 800}}>
                <Grid container>
                    <Grid item xs={12} md={6}>
                        <CardMedia
                            component="img"
                            height="400"
                            image={product.image || 'https://via.placeholder.com/400'}
                            alt={product.name}
                            style={{objectFit: 'contain',backgroundColor: '#f5f5f5'}}
                        />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <CardContent>
                            <Typography gutterBottom variant="h4" component="div">
                                {product.name}
                            </Typography>
                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                {product.category}
                            </Typography>
                            <Typography variant="h5" color="primary" sx={{mt:2}}>
                                Price: ${product.price}
                            </Typography>
                            <Typography variant="body1" sx={{mt:3}}>
                                {product.description || "No description available for this product."}
                            </Typography>
                            <Box sx={{mt:4}}>
                                <Typography variant="caption" color="text.secondary">
                                    Product ID: {product._id || product.id}
                                </Typography>
                            </Box>
                        </CardContent>
                    </Grid>
                </Grid>
            </Card>
        </Box>
    );
};

export default ProductDetails;
