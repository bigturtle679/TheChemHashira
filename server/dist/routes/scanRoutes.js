"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const chemicalController_1 = require("../controllers/chemicalController");
const router = (0, express_1.Router)();
router.post('/', chemicalController_1.scanChemical);
exports.default = router;
