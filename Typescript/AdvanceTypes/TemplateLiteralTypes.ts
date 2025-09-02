type Status = "success" | "failure";
type StatusMessage = `Request was a ${Status}`;

const message: StatusMessage = "Request was a success"; // Valid
// const invalidMessage: StatusMessage = "Request was a pending"; // Error