import express from 'express';
import { postFunc } from './Insert/controller.js';
import { getFunc } from "./ShowAll/controller.js";
import { deleteFunc } from "./Delete/controller.js";
import { alterFunc } from "./Alter/controller.js";

const tableName = "BillsTable";

const router = express.Router();
router.post('/Alter/:pk',express.json(), (req, res) => alterFunc({ req, res, inTableName: tableName }));
router.delete('/Delete/:pk', (req, res) => deleteFunc({ req, res, inTableName: tableName }));
router.post('/Insert', express.json(), (req, res) => postFunc({ req, res, inTableName: tableName }));
router.get('/ShowAll', (req, res) => getFunc({ res, inTableName : tableName}));
router.post('/Insert', express.json(), (req, res) => postFunc({ req, res, inTableName : tableName}));

export { router };