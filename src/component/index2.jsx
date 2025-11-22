import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const SingleVideoPlayer = ({id}) => {
    const location = useLocation();
    const navigate = useNavigate()
    const [url, setUrl] = useState('');

    useEffect(()=>{
        setUrl(location.state.id)
    }, [])

    const goBack = () => {
        console.log("sdasdasd");
        setUrl('')
        navigate("/")
    }
    return (
        <>
        <div style={{ display: "flex" }}>
            <button style={{ marginRight: "auto" }} onClick={() => goBack()}>Go Back</button>
        </div>
        <div>
            <ReactPlayer
            url={location.state?.id}
            playing
            controls
            autoplay
            muted
            width="100%"
            height="100%"
            pip={true}
            onError={e => handleError(e)}
            previewTabIndex={1}
            />
        </div>
            </>
    )
}

export default SingleVideoPlayer