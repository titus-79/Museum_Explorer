import { useEffect, useState } from "react"
import { fetchMuseum, type Museum } from "../../service/museumService"
import { useNavigate } from "react-router";

function MuseumList() {
    const [museumList, setMuseumList] = useState<Museum[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate()

    useEffect(() => {
        fetchMuseum()
            .then((museums) => setMuseumList(museums))
            .finally(() => setLoading(false));
    }, []);

    const filteredMuseum = museumList.filter((museum) => {
        const search = searchTerm.toLowerCase();
        return (
            museum.name.toLowerCase().includes(search) ||
            museum.city.toLowerCase().includes(search)
        );
    });

    if (loading) return <p>Chargement...</p>

    return (
        <main>
        <h1>Museum Explorer</h1>
        <div className="searchBarContainer">
            <input
                type="text"
                placeholder="Rechercher par nom ou ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <ul className="museumListContainer">
            {filteredMuseum.map((museum) => (
                <li className="museumList"
                    key={museum.id}
                    onClick={() => {
                        navigate(`/detail/${museum.id}`)}}
                    style={{ cursor: "pointer"}}>
                        <h2>{museum.name}</h2>
                        <img src={museum.image} alt={museum.name} width={300}/>
                        <h3>{museum.city}</h3>

                </li>
            ))}
        </ul>
        </main>
    )
}

export default MuseumList