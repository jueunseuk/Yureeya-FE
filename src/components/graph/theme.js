export const chartTheme = {
    text: { fill: "var(--color-text-secondary)", fontFamily: "var(--font-family-base)" },
    axis: {
        domain: { line: { stroke: "var(--color-border-strong)" } },
        ticks: { line: { stroke: "var(--color-border-strong)" } },
    },
    grid: { line: { stroke: "var(--color-divider)" } },
    tooltip: {
        container: {
            color: "var(--color-text-primary)",
            background: "var(--color-surface)",
            boxShadow: "var(--shadow-md)",
        },
    },
};
