import { getAreaColor } from "@/lib/areaColors";

export const TagArea = ({ name, tagName, color }: { name?: string | null; tagName?: string | null; color?: string | null }) => {
    const label = tagName?.trim() || name?.trim();
    return label ? <span className={`tag tag--area-${getAreaColor(color)}`}>{label}</span> : null;
};
