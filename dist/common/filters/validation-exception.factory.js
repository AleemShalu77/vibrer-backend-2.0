"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationExceptionFactory = void 0;
const common_1 = require("@nestjs/common");
const validationExceptionFactory = (errors) => {
    const formatError = (errors) => {
        return errors.map(err => {
            if (err.children && err.children.length > 0) {
                return formatError(err.children);
            }
            return err.constraints ? Object.values(err.constraints) : [];
        }).flat();
    };
    const messages = formatError(errors);
    return new common_1.BadRequestException({ message: messages[0] || 'Validation error', result: null });
};
exports.validationExceptionFactory = validationExceptionFactory;
//# sourceMappingURL=validation-exception.factory.js.map