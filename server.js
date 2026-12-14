import express from 'express'
import { connectDB } from './src/config/db.js'
import mesuresRoutes  from './src/routes/mesuresRoutes.js';
import cors from 'cors';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*'
}));
app.use(express.json());

app.use(mesuresRoutes);

app.get('/api/sante', (req, res) => {
     res.json({ status: "API Météo en ligne" });
})

await connectDB();

app.listen(PORT, '0.0.0.0',() => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
})