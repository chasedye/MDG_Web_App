import type { DefaultVideo } from "../VideoObject/VideoObject"
import VideoObject from "../VideoObject/VideoObject"
import styles from './VideoSearchResults.module.css'


export type VideoResultsProps = {
    searchResults: DefaultVideo[];
    handleSelect: (selectedVideo: DefaultVideo) => void;
}

export default function VideoSearchResults({searchResults, handleSelect}: VideoResultsProps){
    if (searchResults.length == 0){
        return(
            <section className={`${styles.resultsSection}`}>
                <div className={`${styles.noResults}`}>
                    <div className="emptyResultsMessage">No Results</div>
                </div>
            </section>
        );
    }
    
    return (
        <section className={`${styles.resultsSection}`}>
            < div className={`${styles.results}`}>
                {searchResults.map(
                    (item, i) => (
                        <VideoObject handleSelect={handleSelect} key={i} video={item} />
                    ))}
            </div>
        </section>
    );
}