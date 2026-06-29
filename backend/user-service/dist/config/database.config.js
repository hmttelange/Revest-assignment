"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabaseConfig = getDatabaseConfig;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
function getDatabaseConfig(entities) {
    return {
        type: 'postgres',
        url: process.env.DATABASE_URL,
        entities,
        synchronize: process.env.NODE_ENV !== 'production',
        logging: process.env.DB_LOGGING === 'true',
        ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
    };
}
//# sourceMappingURL=database.config.js.map