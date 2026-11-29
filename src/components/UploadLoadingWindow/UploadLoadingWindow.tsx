import style from "./UploadLoadingWindow.module.css";




export default function UploadLoadingWindow() {
   
    return (
        <div className={`${style.loadingDisplay}`}>
            <label>Loading...</label>
        </div>
    )
}