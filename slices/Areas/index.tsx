import { AreaCard } from "@/components/AreaCard";

const blockClass = "Areas";

export const Areas = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className={blockClass}>
            <div className="container">
                <div className="Areas__content">
                    <div className="block-top">
                        <div className="tag">ÁREAS DE TRABAJO</div>
                        <h2 className="h3">Pensar una Argentina Grande</h2>
                        <p>
                            Frente a las deudas políticas, económicas y sociales
                            actuales, trabajamos en áreas temáticas que las
                            abordan y aportan información rigurosa.
                        </p>
                    </div>
                    <div className="Areas__grid">
                        <AreaCard />
                        <AreaCard />
                        <AreaCard />
                    </div>
                </div>
            </div>
        </div>
    );
};
