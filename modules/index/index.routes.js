import { Router } from "express";
import * as indexController from "./index.controller.js";

const router = Router();

router.get('/test', indexController.getHello)
router.post('/test', indexController.postData)

export default router;