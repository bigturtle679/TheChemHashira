"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const chemicalController_1 = require("../controllers/chemicalController");
const router = (0, express_1.Router)();
router.get('/', chemicalController_1.getChemicals);
router.get('/:name', chemicalController_1.getChemicalByName);
exports.default = router;
