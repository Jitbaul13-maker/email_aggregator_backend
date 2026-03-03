class ApiError extends Error {
    constructor(status, message = "Failure", stack = "", success = false) {
        super(message);
        this.status = status;
        this.message = message;
        this.success = success;

        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export { ApiError };