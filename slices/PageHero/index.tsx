const blockClass = "PageHero";

export const PageHero = () => {
    return (
        <div className={blockClass}>
            <figure className="has-darkheader">
                <img src="https://placehold.co/600x400" alt="" />
            </figure>
            <div className="container">
                <h1 className="h2">
                    Un espacio para construir una Argentina grande
                </h1>
                <p>
                    Somos un espacio de encuentro, debate y producción de
                    información. Trabajamos para contribuir a un país integrado,
                    federal y con justicia social, conectando investigación,
                    formación y políticas públicas.
                </p>
                <div className="button__cont">
                    <a href="" className="button">
                        <span>conocé nuestro trabajo</span>
                    </a>
                </div>
            </div>
        </div>
    );
};
