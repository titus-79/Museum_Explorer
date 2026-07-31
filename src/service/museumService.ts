const BASE_URL ="https://museumapi.hackeuse.fr"

export interface Location {
    latitude: string;
    longitude: string;
}

export interface AccessibilityGuide {
    acces: string;
    adaptedEquipment: string[];
    receptionConditions: string;
}

export interface Museum {
    id: string;
    name: string;
    image: string;
    description: string;
    city: string;
    address: string;
    location: Location;
    domain: string;
    openingHours: string;
    prices: string;
    accessibility: string;
    service: string[];
    accessibilityGuide: AccessibilityGuide
}

export interface MuseumDetail extends Museum {

}

export const fetchMuseum = ():Promise<Museum[]> =>
    fetch(`${BASE_URL}/museums`)
        .then((res) => res.json())

export const fetchMuseumById = (id: string): Promise<MuseumDetail> =>
    fetch(`${BASE_URL}/museums/${id}`)
        .then((res) => res.json()); 
