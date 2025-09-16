"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthCheck = void 0;
const health_1 = require("../models/health");
const healthCheck = (req, res) => {
    res.json(health_1.healthModel);
};
exports.healthCheck = healthCheck;
