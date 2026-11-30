import style from "./VideoStreamPage.module.css";
import StreamVideo from "../../components/VideoStreamObject/VideoStreamObject"; 
import type { DefaultVideo } from "../../components/VideoObject/VideoObject";

interface VideoStreamPageProps {
  video: DefaultVideo;
}

function VideoStreamPage({video}: VideoStreamPageProps) {

  return (
    <section className={`page ${style.stream}`}>
      <StreamVideo {...video} ></StreamVideo>

    </section>
  );
}

export default VideoStreamPage