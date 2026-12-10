export const TagCategoria = ({ name }: { name?: string | null }) => {
    const label = name?.trim();
    return label ? <span className="tag">{label}</span> : null;
};
