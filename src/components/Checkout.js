import { useEffect, useState } from "react";
import { Paper, Card, Stack, Typography, Button, Box, Divider, } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart, selectCart, clear, } from "./cart-slice";

const Checkout = () => {
    const dispatch = useDispatch();
    const cartState = useSelector(selectCart);
    const [totalPayable, setTotalPayable] = useState(0);
    const [subTotal, setSubTotal] = useState(0);

    const toNumber = (val) =>
        typeof val === "string" ? parseFloat(val.replace(/[^\d.]/g, "")) : val;

    useEffect(() => {
        const calculateTotal = () => {
            let total = 0;
            let sub = 0;

            const cartMap = {};
            cartState.forEach((item) => {
                const price = toNumber(item.price);
                sub += item.qty * price;

                cartMap[item.title.toLowerCase()] = {
                    ...item,
                    price,
                };
            });

            // Cheese: Buy 1 get 1 free
            const cheese = cartMap["cheese"];
            if (cheese) {
                const paidQty = Math.ceil(cheese.qty / 2);
                total += paidQty * cheese.price;
            }

            // Bread: 50% off if soup is in cart
            const soup = cartMap["soup"];
            const bread = cartMap["bread"];
            if (bread) {
                let discountedQty = 0;
                if (soup) {
                    discountedQty = Math.min(bread.qty, soup.qty);
                }
                const fullPriceQty = bread.qty - discountedQty;
                total += fullPriceQty * bread.price + discountedQty * (bread.price / 2);
            }

            // Milk: No offer
            const milk = cartMap["milk"];
            if (milk) {
                total += milk.qty * milk.price;
            }

            // Butter: 1/3 off
            const butter = cartMap["butter"];
            if (butter) {
                total += butter.qty * (butter.price * (2 / 3));
            }

            // Soup: No offer
            if (soup) {
                total += soup.qty * soup.price;
            }

            setSubTotal(sub);
            setTotalPayable(Math.round(total * 100) / 100); // Rounded to 2 decimal
        };

        calculateTotal();
    }, [cartState]);

    const add = (prod) => {
        dispatch(addToCart(prod));
    };

    const remove = (id) => {
        dispatch(removeFromCart({ id }));
    };

    const clearCart = () => {
        dispatch(clear());
    };

    const handleProceedToPay = () => {
        alert(`Your Total Amount is £${totalPayable}. We will collect the payment as Cash on Delivery.`);
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 800, margin: "auto" }}>
            <Typography variant="h5" gutterBottom>
                Basket
            </Typography>

            <Stack spacing={2}>
                {cartState.map((prod) => (
                    <Card key={prod.id} sx={{ p: 2 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Stack spacing={1}>
                                <Typography variant="subtitle1" fontWeight="bold">
                                    {prod.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    £{toNumber(prod.price).toFixed(2)}
                                </Typography>
                                <Typography variant="body2">
                                    Item price £{toNumber(prod.price).toFixed(2)} * {prod.qty} ={" "}
                                    <strong>£{(toNumber(prod.price) * prod.qty).toFixed(2)}</strong>
                                </Typography>
                            </Stack>

                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Button variant="contained" onClick={() => remove(prod.id)}>
                                    –
                                </Button>
                                <Typography>{prod.qty}</Typography>
                                <Button variant="contained" onClick={() => add(prod)}>
                                    +
                                </Button>
                            </Stack>
                        </Stack>
                    </Card>
                ))}
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Stack spacing={1} sx={{ textAlign: "right" }}>
                <Typography variant="subtitle1">
                    <strong>Sub Total: </strong>£{subTotal.toFixed(2)}
                </Typography>

                <Typography variant="subtitle1" sx={{ color: "error.main" }}>
                    <strong>Savings: </strong>£{(subTotal - totalPayable).toFixed(2)}
                </Typography>

                <Typography variant="h6">
                    <strong>Total Amount: £ {totalPayable.toFixed(2)}</strong>
                </Typography>
            </Stack>

            <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                <Button variant="contained" onClick={handleProceedToPay}>
                    Proceed to Pay
                </Button>
                <Button variant="contained" color="error" onClick={clearCart}>
                    Clear Cart
                </Button>
            </Stack>
        </Paper>
    );
};

export default Checkout;
