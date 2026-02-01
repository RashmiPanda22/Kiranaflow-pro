const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const inventoryRoutes = require('./routes/inventory');

const app = express();

app.use(cors());
app.use(express.json());

// --- MONGODB ATLAS CONNECTION ---
// 1. <db_password> hata kar apna password dalo
// 2. .net/ ke baad 'kiranaFlowDB' add kiya hai naya database banane ke liye
const atlas_uri = "mongodb+srv://rashmipanda591_db_user:PtFZDnNwuvOz2Wjt@clusterfreelancer.tvhegu8.mongodb.net/kiranaFlowDB?retryWrites=true&w=majority&appName=Clusterfreelancer";

mongoose.connect(atlas_uri)
    .then(() => {
        console.log("✅ Atlas Connected: KiranaFlow Database is live!");
    })
    .catch((err) => {
        console.log("❌ Connection Error! Check your password or Network Access.");
        console.log(err);
    });

app.use('/api/products', inventoryRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});