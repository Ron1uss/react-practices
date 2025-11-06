import './index.css';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from "./context/books";
import { ThemeProvider } from "./context/theme";
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider>
            <Provider>
                <App/>
            </Provider>
        </ThemeProvider>
    </StrictMode>,
)