import NavBar from "./components/NavBar/AdminNavBar"
import type { NavbarRef } from "./components/NavBar/AdminNavBar";
import { Route, Routes } from "react-router-dom";
import VideoSearchPage from "./pages/VideoSearchPage/VideoSearchPage";
import VideoUploadPage from "./pages/VideoUploadPage/VideoUploadPage";
import VideoStreamPage from "./pages/VideoStreamPage/VideoStreamPage";
import type { DefaultVideo } from "./components/VideoObject/VideoObject"; 
import '@mantine/core/styles.css'
import { MantineProvider } from "@mantine/core";
import './components/App.css';
import { useState, useRef } from "react";


function App() {
  const navBarRef = useRef<NavbarRef>(null);
  const[video, setVideo] = useState<DefaultVideo | null>(null)

  const handleVideoSelected = (selectedVideo: DefaultVideo) => {
      setVideo(selectedVideo);
      navBarRef.current?.videoSelected(selectedVideo != null);
  }

  return (
    <MantineProvider>
    <div className="container">
        <NavBar ref={navBarRef} />
        <Routes>
          { video != null && <Route path="/stream" element={<VideoStreamPage video={video} />} /> }
          <Route path="/search" element={<VideoSearchPage handleSelect={handleVideoSelected}/>} />
          <Route path="/upload" element={<VideoUploadPage />} />
        </Routes>
    </div>
    </MantineProvider>
  );
}

export default App
