import axios from "axios";
import { useEffect } from "react"
import ReactPlayer from "react-player";
import { useNavigate } from "react-router-dom";

let videoUrlList = [
    "http://192.168.2.11:8000/videos/video",
    "http://192.168.2.11:8000/videos/video1",
    "http://192.168.2.11:8000/videos/video2",
    "http://192.168.2.11:8000/videos/video3",
    "http://192.168.2.11:8000/videos/video4",
    "http://192.168.2.11:8000/videos/video5",
    "http://192.168.2.11:8000/videos/video6",
    "http://192.168.2.11:8000/videos/video7",
    "http://192.168.2.11:8000/videos/video8",
    "http://192.168.2.11:8000/videos/video9",
    "http://192.168.2.11:8000/videos/video10",
    "http://192.168.2.11:8000/videos/video11",
    "http://192.168.2.11:8000/videos/video12",

]

const VideoPlayer = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const errorMsg = async () => {
            try {
                const response = await axios.get("http://192.168.2.11:8000/message");
                setError(response);
            } catch (error) {
                console.log("error", error);
            }
        }
        errorMsg()
    }, []);

    const onClicked = (el) =>{
        navigate("/detailed",{state:{id: el}})
    }

    return (
        <>
        <div>
            <search  style={{ marginLeft: "auto" }}>search

            </search>
        </div>
            {
            videoUrlList.length > 0 ?
            (
                <div style={{display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
                    <>
                    {
                        videoUrlList.map(el => {
                            return (
                                    <div style={{display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 10, width: "300px", height:"250px"}} onClick={() => onClicked(el)}>
                                        <ReactPlayer
                                        url={el}
                                        // playing
                                        // controls
                                        light={false}
                                        autoplay
                                        muted
                                        width="100%"
                                        height="100%"
                                        pip={true}
                                        />
                                    </div>
                                )
                            })
                        }
                    </>

                </div>
            ) : (
                <></>
            )
            }
        </>
    )
}

export default VideoPlayer