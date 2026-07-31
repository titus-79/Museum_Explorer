const BASE_URL ="https://museumapi.hackeuse.fr"

export interface Exhibition {
    id: string;
    title: string;
    theme: string;
    shortDescription: string;
    startDate: string;
    endDate: string;
    type: string;
}

export const fetchExhibitionsByMuseum = (museumId: string): Promise<Exhibition[]> =>
    fetch(`${BASE_URL}/exhibitions?museumId=${museumId}`)
        .then((res) => res.json());