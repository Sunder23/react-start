import {useTracks} from "../bll/useTracks.ts";
import {TrackItem} from "./TrackItem.tsx";
import style from './Playlist.module.css'

type Props = {
    selectedTrackId: string | null;
    onTrackSelect: (trackId: string) => void;
}

export function Playlist(props: Props) {

    const {tracks} = useTracks();

    return (
        <>
            {tracks === null && <div> Loading...</div>}
            {tracks?.length === 0 && <div> Loading...</div>}
            <ul className={style.tracks}>
                {
                    tracks?.map(track => {
                        return (
                            <TrackItem
                                key={track.id}
                                track={track}
                                isSelected={props.selectedTrackId === track.id}
                                onTrackSelect={props.onTrackSelect}
                            />
                        )
                    })
                }
            </ul>
        </>
    )
}