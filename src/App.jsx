import { Routes, Route, useLocation } from "react-router-dom";

import Home from './pages/Home';
import About from './pages/About';
import Jurusan from './pages/Jurusan';
import { useEffect, useState } from 'react';
import { BarLoader } from 'react-spinners';
import { } from "module";
import NotFound from "./pages/NotFound";
import Footer from "./bar/Footer";
import JurusanTKJ from './pages/Jurusan/JurusanTKJ';
import JurusanRPL from './pages/Jurusan/JurusanRPL';

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false)
    }, 0);
  }, [])
  return (
    <div>
      {
        loading ?
          <div className="flex relative items-center justify-center h-screen">
            <BarLoader
              height={3}
              width={170}
              color={"#5aa79f"}
              loading={loading}
              // cssOverride={override}
              aria-label="Loading Spinner"
              data-testid="loader"
            // className="h-[100px]"
            />
            <p className="absolute top-[78%] left-1/2 transform self-center text-center -translate-x-1/2 px-[10vw] text-xs w-[100%] " ><strong>Tips:</strong> <em>For the best experience, we recommend viewing this website on a desktop.</em></p>
          </div>
          :
          <>
            <Routes location={location} key={location.key}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/jurusan" element={<Jurusan />}> 
                <Route path="rpl" element={<JurusanRPL />} />
                <Route path="tkj" element={<JurusanTKJ />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </>
      }
    </div>
  );
}

export default App;