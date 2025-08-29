import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import gameRouter from './routers/gameRouter.js';
import customerRouter from './routers/customerRouter.js';
import rentalRouter from './routers/rentalRouter.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(gameRouter);
app.use(customerRouter);
app.use(rentalRouter); 

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
