import type { DefaultVideo } from "../../components/VideoObject/VideoObject"
import VideoSearchResults from "../../components/VideoSearchResults/VideoSearchResults";
import SearchBar, { type Query } from "../../components/VideoSearchBar/VideoSearchBar"
import styles from "./VideoSearchPage.module.css"
import { useImperativeHandle, useState } from "react";
import type {Ref} from "react";



interface SearchPageProps {
    handleSelect: (selectedVideo: DefaultVideo) => void;
}

export default function VideoSearchPage({handleSelect}: SearchPageProps) {

    const [results, setResults] = useState<DefaultVideo[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    function handleQuery(query: Query): void{
        /*
        This is where we will handle a resource query
        */
        setLoading(true);
        setError(null);
        let haveData = query ? true : false;
        let temp: DefaultVideo[] = []
        if (!haveData){
            temp = [
                {vid_name:"title3", vid_description:"Temp Desc", upload_date:"November 1 2026"},
                {vid_name:"Temp 2", vid_description:"Temp Desc 2", upload_date:"November 11 2026"}
            ]
        } 
        else {
            temp = [
                {vid_name:"title3", vid_description:"Temp Desc", upload_date:"November 1 2026"},
                {vid_name:"Temp 2", vid_description:"Temp Desc 2", upload_date:"November 11 2026"}
            ]
        }
        setResults(temp);
        setLoading(false);
    }

    return(
        <section className={`page ${styles.videoSearchPage}`}>
            <SearchBar onSearch={handleQuery} />
            <VideoSearchResults handleSelect={handleSelect} searchResults={results}/>
        </section>
    );
}