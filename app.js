const express = require('express')
const cors = require('cors')

const indexRoutes = require('./modules/index/index.routes.js')

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", indexRoutes);

module.exports = app;