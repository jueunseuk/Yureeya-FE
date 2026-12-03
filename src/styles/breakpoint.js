export const breakpoint = { mobile: "480px", tablet: "768px", desktop: "1024px", wide: "1440px" };

export const media = Object.fromEntries(Object.entries(breakpoint).map(([name, width]) => [name, `@media (min-width: ${width})`]));
