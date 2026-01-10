import { Router } from "express";
import marineController from "./marine.controller";

const router = Router();

router.get("/get", marineController.getMarineData);
router.post('/post', marineController.postMarineData);


export default router;
