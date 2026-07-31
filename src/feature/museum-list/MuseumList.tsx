import { useEffect, useState } from "react"
import { fetchMuseum, type Museum } from "../../service/museumService"
import { useNavigate } from "react-router";

function MuseumList() {
    const [museumList, setMuseumList] = useState<Museum[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const navigate = useNavigate()

    useEffect(() => {
        fetchMuseum()
            .then((museums) => setMuseumList(museums))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main>
        <h1>Museum Explorer</h1>
        <ul className="museumListContainer">
            {museumList.map((museum) => (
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