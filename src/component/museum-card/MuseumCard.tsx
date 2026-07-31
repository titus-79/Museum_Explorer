import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import {type Exhibition} from "./../../service/exhibitionService"

interface MuseumCardProps {
    name: string;
    description: string;
    address: string;
    exhibitions: Exhibition[];
    latitude: string;
    longitude: string;
}
// nom, une courte présentation, sa ville, son adresse et la liste des expositions
function MuseumCard({name, description, address, exhibitions, latitude, longitude}: MuseumCardProps) {

    return (
        <>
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
        <div className="mapWrapper">
            <MapContainer 
            center={[latitude, longitude]} 
            zoom={15} 
            scrollWheelZoom={false}
            style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[latitude, longitude]}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
        </>
    )

}

export default MuseumCard;