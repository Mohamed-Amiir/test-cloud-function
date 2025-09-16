"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const express_1 = __importDefault(require("express"));
const healthRouter_1 = __importDefault(require("./routers/healthRouter"));
const userRouter_1 = __importDefault(require("./routers/userRouter"));
const app = (0, express_1.default)();
app.use("/", healthRouter_1.default);
app.use("/", userRouter_1.default);
// Export as Google Cloud Function handler
exports.handler = app;
