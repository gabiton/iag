import { MediosCard } from "@/components/MediosCard";

const blockClass = "EnLosMedios";

export const EnLosMedios = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className={blockClass}>
            <div className="container">
                <div className="EnLosMedios__top">
                    <h2 className="h3">IAG en los medios</h2>
                    <a href="" className="button">
                        <span>Ver más</span>
                    </a>
                </div>
                <div className="EnLosMedios__grid">
                    <MediosCard />
                    <MediosCard />
                    <MediosCard />
                    <MediosCard />
                    <MediosCard />
                </div>
            </div>
        </div>
    );
};
