import { useState } from "react";
import Dropdown from "@/common/basic/Dropdown";

const icons = {
    light: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" /></>,
    dark: <path d="M20.5 15A8.5 8.5 0 0 1 9 3.5 8.5 8.5 0 1 0 20.5 15Z" />,
    system: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
};

const options = [["light", "라이트"], ["dark", "다크"], ["system", "시스템"]].map(([value, label]) => ({
    value,
    label,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[value]}</svg>,
}));

const ThemeSelect = () => {
    const root = document.documentElement;
    const [preference, setPreference] = useState(() => root.dataset.themePreference ?? "light");

    const handleChange = (value) => {
        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.dataset.themePreference = value;
        root.dataset.theme = value === "system" ? (isDark ? "dark" : "light") : value;
        setPreference(value);
        try {
            localStorage.setItem("yureeya-ui-theme", value);
        } catch {
            // The current theme still applies if storage is unavailable.
        }
    };

    return <Dropdown label="화면 테마" value={preference} options={options} onChange={handleChange} />;
};

export default ThemeSelect;
