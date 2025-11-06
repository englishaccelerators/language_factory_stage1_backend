
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
dotenv.config();

import reasonRoutes from './routes/reason.js';
import bcRoutes from './routes/bc.js';
import sequenceRoutes from './routes/sequences.js';
import textRoutes from './routes/text.js';
import systemRoutes from './routes/system.js';

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

app.use('/stage1/reason', reasonRoutes);
app.use('/stage1/bc', bcRoutes);
app.use('/stage1/sequences', sequenceRoutes);
app.use('/stage1/text', textRoutes);
app.use('/stage1/system', systemRoutes);

const port = process.env.PORT || 8790;
app.listen(port, () => console.log(`Language Factory Stage-1 backend running on port ${port}`));
