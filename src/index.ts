import express from 'express';
import { router } from './routes/email';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 3200;

app.use(express.json());
app.use('/send', cors(), router);

app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
});