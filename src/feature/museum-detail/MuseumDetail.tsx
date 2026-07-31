import { useEffect, useState } from "react"
import { fetchMuseumById, type MuseumDetail as MuseumDetailType } from "../../service/museumService"
import { useNavigate, useParams } from "react-router";
import { type Exhibition as ExhibitionType, fetchExhibitionsByMuseum } from "../../service/exhibitionService";
import MuseumCard from "../../component/museum-card/MuseumCard";

function MuseumDetail() {
    const { id } = useParams<{ id: string }>();
    const [museum, setMuseum] = useState<MuseumDetailType | null>(null);
    const [exhibitions, setExhibitions] = useState<ExhibitionType[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!id) return;
        fetchExhibitionsByMuseum(id)
            .then((data) => setExhibitions(data))
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        if (!id) return;
        fetchMuseumById(id)
            .then((data) => setMuseum(data));
    }, [id]);

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (!museum) {
        return <p>Musée introuvable.</p>;
    }

    return (
        <>
            <button onClick={() => navigate(-1)}>Retour</button>
            <h1>Fiche de présentation</h1>
            <MuseumCard
                name={museum.name}
                description={museum.description}
                address={museum.address}
                exhibitions={exhibitions}
                latitude={museum.location.latitude}
                longitude={museum.location.longitude}
            />
        </>
    )
}

export default MuseumDetail