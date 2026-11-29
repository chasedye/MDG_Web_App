import style from "./VideoObject.module.css";
import Logo from './../../assets/sampleMDG.png'

export type DefaultVideo = {
        vid_name: string;
        vid_description: string;
        upload_date:    string;
    }


interface VideoProps {
    video: DefaultVideo;
    handleSelect: (selectedVideo: DefaultVideo) => void;
}

export const VideoObject = ({video, handleSelect}: VideoProps) => {

    const handleClick = () => {
        handleSelect(video);
    }

    return (
        <button className={`${style.videoObject}`} onClick={handleClick}>
            <div className={`${style.image}`}>
                <img src={Logo} />
            </div>
            <div className={`${style.nameText}`}>
                <label>Name: {video.vid_name}</label>
            </div>
            <div className={`${style.descText}`}>
                <label>Description: {video.vid_description}</label>
            </div>
            <div className={`${style.dateTextText}`}>
                <label>Upload Date: {video.upload_date}</label>
            </div>
        </button>
    )
};

export default VideoObject;