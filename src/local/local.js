// src/local/local.js

export const setTopostsToLocal = (toposts) => {
    localStorage.setItem("toposts", JSON.stringify(toposts));
};

export const getTopostsFromLocal = () => {
    const data = localStorage.getItem("toposts");

    // SAFETY CHECK
    if (!data || data === "undefined") {
        return [];
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Invalid JSON in localStorage:", error);
        return [];
    }
};
