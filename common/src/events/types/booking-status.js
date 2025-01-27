"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingStatus = void 0;
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["Created"] = "created";
    BookingStatus["Cancelled"] = "cancelled";
    BookingStatus["AwaitingPayment"] = "awaiting:payment";
    BookingStatus["Complete"] = "complete";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
