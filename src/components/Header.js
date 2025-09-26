import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import CartIcon from './CartIcon';
import { NavLink, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { selectCart } from "./cart-slice";
const Link = ({ children, ...props }) => (
    <NavLink
        {...props}
        style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "#eee" : "#fff",
            margin: 5,
        })}
    >
        {children}
    </NavLink>
);

const Header = () => {
    const cartState = useSelector(selectCart);

    const navigate = useNavigate();
    const total = cartState?.length || "0";
    return (
        <Paper component="header" sx={{ p: 2, bgcolor: "primary.main" }}>
            <Stack direction="row" justifyContent="space-between" color="#fff">
                <Box>LOGO</Box>
                <Box>
                    <Link to="/">Product List </Link>
                    <Link to="/checkout"> checkout</Link>
                </Box>
                <Box>
                    <CartIcon total={total} onClick={() => navigate('/checkout')} />
                </Box>
            </Stack>
        </Paper>
    );
};

export default Header;