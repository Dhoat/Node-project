const express = require('express');
const sequelize = require('./config/db');

const userRoutes = require("./routes/index");
const app = express();

const PORT = process.env.PORT || 3000;

app.use("/api", userRoutes);

sequelize.authenticate()
    .then(() => {
        console.log('Connection has been established successfully.');
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });





app.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`);
})