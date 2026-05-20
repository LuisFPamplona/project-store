import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import productsRoutes from "./modules/products/product.routes";
import cartRoutes from "./modules/cart/cart.routes";
import ordersRoutes from "./modules/orders/orders.routes";
import paymentRoutes from "./modules/payment/payment.routes";
import { errorHandler } from "./errors/errorHandler";
import cors from "cors";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
  }),
);

app.use(express.json());

app.use("/api/users", userRoutes);

app.use("/api/sessions", authRoutes);

app.use("/api/products", productsRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", ordersRoutes);

app.use("/api/payment", paymentRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Access the server at http://localhost:${PORT}`);
});
