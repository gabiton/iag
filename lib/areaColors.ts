/** Values match the $area_* variables and tag--area-* classes in SCSS. */
export const areaColors = {
    Celeste: "cyan-accent",
    Azul: "blue-accent",
    Violeta: "purple-accent",
    Magenta: "magent-accent",
    Naranja: "orange-accent",
    Amarillo: "yellow-accent",
    Verde: "grass-accent",
} as const;

export type AreaColor = (typeof areaColors)[keyof typeof areaColors];

/** Accepts current labels and legacy API values; empty or unknown values use blue. */
export function getAreaColor(value: string | null | undefined): AreaColor {
    for (const [label, color] of Object.entries(areaColors)) {
        if (value === label || value === color) return color;
    }
    return areaColors.Azul;
}
