import {useTrack} from "../bll/useTrack.ts";
import style from './TrackDetails.module.css'
type TypeTrackDetails = {
    selectedTrackId: string | null
}

export function TrackDetails(props: TypeTrackDetails) {
    const {selectedTrack} = useTrack(props.selectedTrackId);
    return (
        <div className={style.track}>
            <h2>Details</h2>
            {!props.selectedTrackId && <div>Track is not define</div>}
            {props.selectedTrackId && !selectedTrack && <div>Loading...</div>}
            {selectedTrack && (
                <div>
                    <h3>{selectedTrack.attributes.title}</h3>
                    <h3>Lyrics</h3>
                    <p>{selectedTrack.attributes.lyrics ?? 'No Lyrics'}</p>
                </div>
            )}
            {props.selectedTrackId && selectedTrack && selectedTrack.id !== props.selectedTrackId &&
                <div>Loading...</div>}
        </div>
    )
}