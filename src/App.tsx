import Slider from "./components/slider/slider";
import { Imagenes } from "./constants/imagenes";

function App() {
  return (
    <div className='bg-gray-500'>
      <Slider imagenes={Imagenes} />
    </div>
  );
}

export default App;
