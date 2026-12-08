const blockClass = "Metodologia";

export const Metodologia = () => {
    return (
        <section className={blockClass}>
            <div className="container">
                <div className="Metodologia__top">
                    <figure className="Metodologia__image">
                        <img src="https://placehold.co/524x500" alt="" />
                    </figure>
                    <div className="Metodologia__intro">
                        <h2 className="h3">Nuestra metodología</h2>
                        <p>
                            Partimos de los problemas concretos de la Argentina para
                            producir conocimiento, analizar evidencia y construir
                            propuestas.
                        </p>
                        <p>
                            Investigamos distintas dimensiones de cada desafío,
                            combinamos información cuantitativa y cualitativa y ponemos
                            en diálogo distintas perspectivas y saberes.
                        </p>
                    </div>
                </div>
                <div className="Metodologia__bottom">
                    <div className="Metodologia__text">
                        <p>
                            Nuestro trabajo busca conectar investigación, debate y
                            acción: producir información rigurosa, hacerla accesible y
                            convertirla en herramientas que puedan contribuir al diseño
                            y la discusión de políticas públicas.
                        </p>
                        <p>
                            A través de nuestros informes, publicaciones, encuentros y
                            espacios de formación, buscamos que el conocimiento circule
                            y contribuya a enriquecer la conversación pública y la
                            planificación de un nuevo modelo de desarrollo para nuestro
                            país.
                        </p>
                    </div>
                    <div className="Metodologia__collage">
                        <figure className="Metodologia__image Metodologia__image--back">
                            <img src="https://placehold.co/416x390" alt="" />
                        </figure>
                        <figure className="Metodologia__image Metodologia__image--front">
                            <img src="https://placehold.co/318x298" alt="" />
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    );
};
