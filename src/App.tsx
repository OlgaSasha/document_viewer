import "./index.css"
import Header from "./components/Header/Header.tsx";
import Sidebar from "./components/Sidebar/Sidebar.tsx";

import Viewer from "./components/Viewer/Viewer.tsx";



function App() {
    return (
        <div className="app-wrapper">

            <Header />


            <div className="main-layout">
                <Sidebar />
                <Viewer />
            </div>
        </div>
    );
}


export default App
