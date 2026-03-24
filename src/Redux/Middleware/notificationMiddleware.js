export const notificationMiddleware = (store) => (next) => (action) => {
    const { type, payload, error } = action;

    // only check asyncThunk actions ending with /fulfilled or /rejected
    if (type.endsWith("/fulfilled")) {
        if (payload?.message) {
            store.dispatch({
                type: "notification/showNotification",
                payload: { message: payload.message, severity: "success" },
            });
        }
    } else if (type.endsWith("/rejected")) {
        if (payload || error) {
            store.dispatch({
                type: "notification/showNotification",
                payload: {
                    message: payload || error?.message || "Something went wrong",
                    severity: "error",
                },
            });
        }
    }

    return next(action);
};
