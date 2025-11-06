import { createContext, useState, useContext } from "react";
import React from "react";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    const theme = {
        isDarkMode,
        toggleTheme,
        colors: {
            background: isDarkMode ? '#1a1a1a' : '#ffffff',
            text: isDarkMode ? '#ffffff' : '#333333',
            cardBackground: isDarkMode ? '#2d2d2d' : '#f5f5f5',
            cardText: isDarkMode ? '#ffffff' : '#333333'
        }
    };

    return React.createElement(ThemeContext.Provider, { value: theme }, children);
}

function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}

export { ThemeProvider, useTheme };
export default ThemeContext;