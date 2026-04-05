"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const communityController_1 = require("../controllers/communityController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
router.route('/').get(communityController_1.getPosts).post(authMiddleware_1.protect, communityController_1.createPost);
exports.default = router;
