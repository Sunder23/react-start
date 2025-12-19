const API_KEY = 'b91081cc-4b7e-48f5-81a4-826daab73d20'
const headers = {
    'api-key': API_KEY
}

export const getTrackById = (trackId: string) => {
    return fetch(`https://musicfun.it-incubator.app/api/1.0/playlists/tracks/${trackId}`,
        {
            headers: headers
        })
        .then(response => response.json())
}

export const getTracks = () => {
    return fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks?pageSize=5',
        {
            headers: headers
        })
        .then(response => response.json())
}