import "./index.css"
import Header from "./components/Header/Header.tsx";
import Sidebar from "./components/Sidebar/Sidebar.tsx";

import Viewer from "./components/Viewer/Viewer.tsx";

function App() {


  return (
      <>

        <Header />
        <main className="main_layout">
          <Sidebar />
          <Viewer />
        </main>

      </>

  );
}
export default App
