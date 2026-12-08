const blockClass = "button";

export const Button = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="button__cont">
            <a className={blockClass}>
                <span>{children}</span>
            </a>
        </div>
    );
};
