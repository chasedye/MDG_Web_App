import style from "./VideoStreamObject.module.css";
import type { DefaultVideo } from "../VideoObject/VideoObject";
import { useState} from "react";
import { VideoPlayer, VideoSkin } from '@videojs/react/video';
import { HlsJsVideo } from '@videojs/react/media/hlsjs-video';
import '@videojs/react/video/skin.css';
import type { CSSProperties } from 'react';

export interface StreamObject {
    videoSrc: string;
    videoMimeType: string;
}


export default function StreamVideo(video: DefaultVideo) {
    
    const HLS_MIME_TYPE = "application/x-mpegURL";
    const url: string = `${import.meta.env.VITE_PROCESSED_KEY}${video.vid_name}/${video.vid_name}.m3u8`;
    const [videoContent, setVideoContent] = useState<StreamObject | undefined>({videoSrc: url, videoMimeType: HLS_MIME_TYPE });
    
    const getVideoOptions = () => {
        let source = {
            src: videoContent?.videoSrc,
            type: videoContent?.videoMimeType
        };

        return {
            autoplay: false,
            controls: true,
            responsive: true,
            fluid: true,
            sources: [source],
        };
    };


    return (
        <div className={`${style.streamSection}`}>
            <VideoPlayer>
                <VideoSkin style={{ width: '100%', aspectRatio: '16 / 9', '--media-controls-before-start': 'visible' } as CSSProperties}>
                    <HlsJsVideo src={url} playsInline />
                </VideoSkin>
            </VideoPlayer>
            <div className={`${style.infoBox}`}>
                <label className={`${style.title}`}>
                    {video.vid_name}
                </label>
                <label className={`${style.description}`}>
                    {video.vid_description}
                </label>
                <label className={`${style.date}`}>
                    {video.upload_date}
                </label>
            </div>
        </div>
    )
}