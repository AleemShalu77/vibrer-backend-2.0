"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pgConfig = exports.mongoConfig = void 0;
const config_1 = require("@nestjs/config");
exports.mongoConfig = (0, config_1.registerAs)('mongodb', () => ({
    uri: process.env.MONGODB_URI,
}));
exports.pgConfig = (0, config_1.registerAs)('postgres', () => ({
    host: process.env.PG_HOST,
    port: parseInt(process.env.PG_PORT || '5432', 10),
    username: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    database: process.env.PG_DATABASE,
}));
//# sourceMappingURL=database.config.js.map