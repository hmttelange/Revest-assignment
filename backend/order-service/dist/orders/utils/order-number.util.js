"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOrderNumber = generateOrderNumber;
function generateOrderNumber() {
    const date = new Date();
    const ymd = date.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = Math.floor(Math.random() * 900 + 100);
    return `ORD-${ymd}-${suffix}`;
}
//# sourceMappingURL=order-number.util.js.map