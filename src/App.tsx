import './App.css'
import {useState, useEffect, type CSSProperties} from "react";

type Attachment = {
    url: string
}
type TrackAttributes = {
    title: string;
    attachments: Attachment[]
}
type Track = {
    id: string,
    attributes: TrackAttributes
}
type TrackDetailsAttributes = {
    title: string;
    attachments: Attachment[]
    lyrics: string
}
type TrackDetailsResource = {
    id: string,
    attributes: TrackDetailsAttributes
}

function App() {
    const [tracks, setTrack] = useState<Track[] | null>(null);
    const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
    const [selectedTrack, setSelectedTrack] = useState<TrackDetailsResource | null>(null);
    useEffect(() => {
        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks?pageSize=5',
            {
                headers: {
                    'api-key': 'b91081cc-4b7e-48f5-81a4-826daab73d20'
                }
            })
            .then(response => response.json())
            .then(json => setTrack(json.data))
    }, [])
    const handleSelectedTrack = (trackId: string) => {
        setSelectedTrackId(trackId)

        fetch(`https://musicfun.it-incubator.app/api/1.0/playlists/tracks/${trackId}`,
            {
                headers: {
                    'api-key': 'b91081cc-4b7e-48f5-81a4-826daab73d20'
                }
            })
            .then(response => response.json())
            .then(json => setSelectedTrack(json.data))
    }

    return (
        <div>
            <button onClick={() => {
                setSelectedTrackId(null)
                setSelectedTrack(null);
            }
            }> remove track list
            </button>
            <div
                style={{
                    display: 'flex',
                    gap: '30px',
                }}
            >
                {tracks === null && <div> Loading...</div>}
                {tracks?.length === 0 &&  <div> Loading...</div>}
                <ul>
                    {
                        tracks.map(track => {
                            const style: CSSProperties = {}
                            if (track.id == selectedTrackId) {
                                style.border = '1px solid green'
                            }
                            const handleClick = () => {
                                handleSelectedTrack(track.id)
                            }
                            return (
                                <li key={track.id}
                                    style={style}
                                    onClick={handleClick}>
                                    {track.attributes.title}
                                    <audio src={track.attributes.attachments[0].url} controls></audio>
                                </li>
                            )
                        })
                    }
                </ul>
                <div>
                    Details
                    {!selectedTrack && <div>Track is not define</div>}
                    {selectedTrackId && !selectedTrack && <div>Loading...</div>}
                    {selectedTrack && (
                        <div>
                            <h3>{selectedTrack.attributes.title}</h3>
                            <h3>Lyrics</h3>
                            <p>{selectedTrack.attributes.lyrics ?? 'No Lyrics'}</p>
                        </div>
                    )}
                    {selectedTrackId && selectedTrack && selectedTrack.id !== selectedTrackId && <div>Loading...</div>}

                </div>
            </div>
        </div>
    )
}

export default App
