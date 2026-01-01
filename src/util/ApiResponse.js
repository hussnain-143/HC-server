export class ApiResponse {
    constructor(message = "success", data, statusCode) {

        this.statusCode = statusCode;
        this.message = message;
        this.success = statusCode < 400;
        this.data = data;
    }
}