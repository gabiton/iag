const blockClass = "Mision";

export const Mision = () => {
    return (
        <div className={blockClass}>
            <div className="container container--large">
                <div className="fadedbox">
                    <div className="Mision__top">
                        <figure className="img1">
                            <img src="https://placehold.co/600x400" alt="" />
                        </figure>
                        <div className="flex">
                            <div className="Mision__top__content">
                                <h2 className="h3">Nuestra misión</h2>
                                <p>
                                    Promovemos y generamos un espacio de
                                    encuentro, debate y producción de
                                    información para fortalecer la vida
                                    democrática, defender el interés nacional y
                                    contribuir al diseño de políticas públicas
                                    para el desarrollo soberano y con inclusión.
                                    Trabajamos para aportar al debate sobre los
                                    principales desafíos de la Argentina y a la
                                    construcción de un país integrado, federal y
                                    con justicia social, donde todas las
                                    personas puedan desarrollar sus proyectos de
                                    vida y realizar su aporte a la grandeza de
                                    la patria.
                                </p>
                            </div>
                            <figure className="img2">
                                <img
                                    src="https://placehold.co/600x400"
                                    alt=""
                                />
                            </figure>
                        </div>
                    </div>
                    <figure className="img3">
                        <img src="https://placehold.co/600x400" alt="" />
                    </figure>
                </div>
            </div>
        </div>
    );
};
