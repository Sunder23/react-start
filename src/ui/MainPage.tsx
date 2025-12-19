import {PageTitle} from "./PageTitle.tsx";
import {Playlist} from "./Playlist.tsx";
import {TrackDetails} from "./TrackDetails.tsx";
import {useTrackSelection} from "../bll/useTrackSelection.ts";

export function MainPage() {
    const {selectedTrackId, handleTrackSelect} = useTrackSelection()
    return (
        <div>
            <PageTitle title={"Music Player"}/>
            <Playlist
                selectedTrackId={selectedTrackId}
                onTrackSelect={handleTrackSelect}
            />
            <TrackDetails selectedTrackId={selectedTrackId}/>
        </div>
    )
}
