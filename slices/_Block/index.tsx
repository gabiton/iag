const blockClass = "_Block";

export const _Block = ({ children }: { children: React.ReactNode }) => {
    return <div className={blockClass}>{children}</div>;
};
