import axios from "axios";

const searchPhotos = axios.create({
    baseURL: 'https://pixabay.com/api/',
    params: {
        key: '53534857-a2006fa0c5db5f85458f6ce50',
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
        per_page: 15,
    },
});

export async function getImagesByQuery(query, currentPage) {
    try {
        const res = await searchPhotos.get('', { params: { q: query, page: currentPage } });
        return res.data;
    } catch (error) {
        throw error;
        }
}


