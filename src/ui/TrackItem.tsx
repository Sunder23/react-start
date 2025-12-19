import type {Track} from "../dal/types.ts";
import type {CSSProperties} from "react";
import style from './TrackItem.module.css'
import clsx from "clsx";
type TrackItemProps = {
    track: Track,
    isSelected: boolean,
    onTrackSelect: (trackId: string) => void,
}

export function TrackItem(props: TrackItemProps) {
    const classes = clsx({
        [style.track]: true,
        [style.selected]: props.isSelected,
    })

    const handleClick = () => {
        props.onTrackSelect(props.track.id)
    }
    return (
        <li
            className={classes}
            key={props.track.id}
            onClick={handleClick}>
            {props.track.attributes.title}
            <audio src={props.track.attributes.attachments[0].url} controls></audio>
        </li>
    )
}