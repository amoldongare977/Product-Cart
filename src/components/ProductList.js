import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import { addToCart, selectCart } from "./cart-slice";
import { fetchProducts } from "./thunk-actions";
import { selectProducts } from "../redux/product-slice";

const ProductList = () => {
    const cartState = useSelector(selectCart); // Accessing the cart state from Redux
    const dispatch = useDispatch(); // Dispatch function to dispatch actions
    const data = useSelector(selectProducts); // Accessing the list of products from Redux

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Check if the product exists in the cart
    const doesExists = (id) => cartState?.some((p) => p.id == id);

    return (
        <Paper sx={{ padding: "20px" }}>
            <h1>Product List</h1>
            <Grid container spacing={2}>
                {Array.isArray(data) && data.length > 0 ? (
                    data.map((prod) => (
                        <Grid item xs={12} md={3} key={prod.id}>
                            <Card sx={{ padding: 2 }}>
                                <img
                                    src={prod?.imageUrl}
                                    alt={prod?.title}
                                    style={{
                                        width: "100%",
                                        height: "150px",
                                        objectFit: "cover",
                                    }}
                                />
                                <Typography variant="h6">{prod?.title}</Typography>
                                <Typography>category: {prod?.category}</Typography>
                                <Typography>Price: £{prod?.price}</Typography>
                                <Typography>Stock: {prod?.stock}</Typography>

                                <Divider sx={{ my: 2 }} />
                                <Stack direction="row" justifyContent="center">
                                    <Button
                                        variant="contained"
                                        onClick={() => dispatch(addToCart(prod))}
                                        disabled={doesExists(prod?.id)}
                                    >
                                        {doesExists(prod?.id) ? "Added" : "Add to Cart"}
                                    </Button>
                                </Stack>
                            </Card>
                        </Grid>
                    ))
                ) : (
                    <p>No products available</p>
                )}
            </Grid>
        </Paper>
    );
};

export default ProductList;
