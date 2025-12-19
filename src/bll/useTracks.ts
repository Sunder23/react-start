import {useEffect, useState} from "react";
import type {Track} from "../dal/types.ts";
import {getTracks} from "../dal/api.ts";

export function useTracks() {
    const [tracks, setTrack] = useState<Track[] | null>(null);
    useEffect(() => {
        getTracks().then(json => setTrack(json.data))
    }, [])

    return {
        tracks
    };
}