import { useState } from "react";
import axios from "axios";
import style from "./VideoUploadPage.module.css";

export default function VideoUploadPage() {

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

    return(
        <section className="page">
            <div className={` ${style.uploadSection}`}>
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
                    <button className={`${style.uploadBtn}`}>
                        Upload
                    </button>
                </div> 
            </div>
        </section>
    );
}