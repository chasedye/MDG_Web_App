import { useState } from 'react';
import axios from "axios";
import style from "./VideoUploadPage.module.css";
import UploadLoadingWindow from "./../../components/UploadLoadingWindow/UploadLoadingWindow";

export default function VideoUploadPage() {
    const apiUrl = import.meta.env.VITE_API_URL;

    function CurrentDate() {
        const today: Date = new Date();
        // Formats based on user's locale (e.g., "11/27/2026")
        const formattedDate: string = today.toLocaleDateString();
        return formattedDate;
    }

    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const date = CurrentDate();

    const [isUploading, setIsUploading] = useState(false);


    function onSubmit(){
        if (!validateInputs)
            return;
        setIsUploading(true);
        uploadVideo();
    }

    async function uploadVideo() {
        console.log("Fetching...");
        try{
            const { data } = await axios.post(
                apiUrl + "/upload",
                { filename: title},
                {  headers: {'Content-Type': 'application/json',}}
            );
            if (!data?.url) throw new Error("No upload URL returned");
    
            const url: string = data['url'];
            const cleanUrl = url.replace(/^"+|"+$/g, "");
            const uploadResponse: Response = await fetch(cleanUrl, {
                method: "PUT",
                headers: {
                    "Content-Type": "video-mp4",
                },
                body: selectedFile,
            });
            if (!uploadResponse.ok) throw new Error(`S3 upload failed: ${uploadResponse.status} ${await uploadResponse.text()}`);
                console.log("uploaded");
        } catch (err) {
            console.error(err);
        } finally {
            setIsUploading(false);
        }
    }

    function validateInputs() {
        if (selectedFile == null) {
            return false;
        }

        if (title == "") {
            return false;
        }

        return true;
    }


    return(
        <section className="page">
            <div className={` ${style.uploadSection}`}>
                {isUploading &&<UploadLoadingWindow /> }
                <div className= {`${style.fileUpload}`} >
                    <label>Video File:</label>
                    <input  type="file" onChange={(e) => {setSelectedFile(e.target.files?.[0] ?? null)}} />
                </div>
                <div className= {`${style.setTitle}`} >
                    <label>Title: </label>
                    <input className={`${style.titleInput}`} value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className= {`${style.setDescription}`} >
                    <label>Description: </label>
                    <textarea className={`${style.descriptionInput}`} value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className= {`${style.setCategory}`} >
                    <label>Category:</label>
                    <input className={`${style.categoryInput}`} value={category} onChange={(e) => setCategory(e.target.value)} />
                </div>
                <div className={`${style.date}`}>
                    <label>Upload Date:</label>
                    <label>{date}</label>
                </div>
                <div className={`${style.footer}`}>
                    <button className={`${style.uploadBtn}`} onClick={onSubmit}>
                        Upload
                    </button>
                </div> 
            </div>
        </section>
    );
}