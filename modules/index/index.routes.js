const { Router } = require('express')
const indexController = require("./index.controller.js");

const router = Router();

router.get('/test', indexController.getHello)
router.post('/test', indexController.postData)

module.exports = router;