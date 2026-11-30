const blockClass = "button";

export const Button = ({ children }: { children: React.ReactNode }) => {
    return <a className={blockClass}>{children}</a>;
};
