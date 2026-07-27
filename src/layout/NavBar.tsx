import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import cart from "../assets/cart.png";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export default function NavBar() {
  return (
    <>
      <AppBar component="nav" sx={{ backgroundColor: "#F8FAFC" }}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <img src={cart} style={{ width: "50px" }} />

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <ul style={{ display: "flex", gap:20 }}>
              <li>
                <Link
                  style={{
                    textDecoration: "none",
                  }}
                  to="/home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  style={{
                    textDecoration: "none",
                  }}
                  to="/cart"
                >
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  style={{
                    textDecoration: "none",
                  }}
                  to="/products"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  style={{
                    textDecoration: "none",
                  }}
                  to="/categories"
                >
                  Categories
                </Link>
              </li>
            </ul>
            <Button>signout</Button>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}
