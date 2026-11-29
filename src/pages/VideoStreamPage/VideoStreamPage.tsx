import "./VideoStreamPage.module.css";
import StreamVideo from "../../components/VideoStreamObject/VideoStreamObject"; 
import type { DefaultVideo } from "../../components/VideoObject/VideoObject";


interface VideoStreamPageProps {
  video: DefaultVideo;
}

function VideoStreamPage({video}: VideoStreamPageProps) {


  return (
    <div>
      <StreamVideo {...video} ></StreamVideo>

    </div>
  );
}

export default VideoStreamPage