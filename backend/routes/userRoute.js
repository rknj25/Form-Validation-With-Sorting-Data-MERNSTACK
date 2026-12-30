import express from 'express';
import { addUser, getUser } from '../controller/add.js';

const router=express.Router();

router.post('/add',addUser)
router.get('/view',getUser)

export default router