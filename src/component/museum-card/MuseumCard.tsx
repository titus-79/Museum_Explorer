interface Exhibition {
    id: string;
    title: string;
    theme: string;
    shortDescription: string;
    startDate: string;
    endDate: string;
    type: string;
}

interface MuseumCardProps {
    name: string;
    description: string;
    address: string;
    exhibitions: Exhibition[];
}
// nom, une courte présentation, sa ville, son adresse et la liste des expositions
function MuseumCard({name, description, address, exhibitions}: MuseumCardProps) {

    return (
        <article className="museumCard">
            <h3>{name}</h3>
            <p>{description}</p>
            <p>{address}</p>
            <ul>{exhibitions.map((exhibition) => (
                <li key={exhibition.id}>
                    <span>{exhibition.title}</span>
                </li>
            ))}
                
            </ul>
        </article>
    )

}