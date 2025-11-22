import './App.css'
import VideoPlayer from "./component/index"
import SingleVideoPlayer from "./component/index2"
import {BrowserRouter as Router, Route, Routes} from "react-router-dom"
import StaticPage from './component/test'

function App() {

  return (
    <div className='App'>
      <Router>
        <Routes>
          <Route path="/" element={<VideoPlayer/>}/>
          <Route path="/detailed" element={<SingleVideoPlayer/>}/>
          <Route path="/page" element={<StaticPage/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
