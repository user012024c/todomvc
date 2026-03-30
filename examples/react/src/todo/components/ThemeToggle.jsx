import { useTheme } from '../ThemeContext';
import './ThemeToggle.css';

export function ThemeToggle() {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button
            className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
            onClick={toggleTheme}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        >
            <div className="toggle-track">
                {/* Stars decoration for dark mode */}
                <span className="toggle-star star-1" />
                <span className="toggle-star star-2" />
                <span className="toggle-star star-3" />

                {/* Sun rays for light mode */}
                <span className="toggle-ray ray-1" />
                <span className="toggle-ray ray-2" />
                <span className="toggle-ray ray-3" />
                <span className="toggle-ray ray-4" />

                <div className="toggle-thumb">
                    {/* Moon craters */}
                    <span className="crater crater-1" />
                    <span className="crater crater-2" />
                </div>
            </div>
        </button>
    );
}
