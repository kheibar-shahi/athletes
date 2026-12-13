import { getAll } from "../../module/athletes";
import AthletesItem from "./AthletesItem";

const AthletesList = () => {
    const generateAthletesItemJSX = () => {
        const athletes = getAll();

        return athletes.map((item, i) => {
            return (
                <AthletesItem
                    key={i}
                    name={item.name}
                    image={item.image}
                    rank={item.rank}
                    title={item.title}
                    profile={item.profile}
                />
            );
        });
    };

    return (
        <section className="athlete-grid">
            {generateAthletesItemJSX()}
        </section>
    );
};

export default AthletesList;