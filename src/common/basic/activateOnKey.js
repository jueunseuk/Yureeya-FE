export const activateOnKey = (event) => {
    if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        event.currentTarget.click();
    }
};
