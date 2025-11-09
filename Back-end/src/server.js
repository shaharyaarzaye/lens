import 'dotenv/config';
import app from './app.js'
import './config/dbConfig/Db.js';
import config from './config/env.js';
import authRoutes from './routes/auth.routes.js'
import groupRoutes from './routes/group.routes.js'
import itemRoutes from './routes/item.routes.js'


// Health check route
app.get('/', (req, res) => {
    res.json({ message: "Server is working fine" });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/groups', groupRoutes);       
app.use('/api/items', itemRoutes);       

// Start server
const PORT = config.PORT;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

});
