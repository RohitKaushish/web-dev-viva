import LiveInput from "./components/LiveInput";
import RoutingDemo from "./components/RoutingDemo";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div>
        <LiveInput />
        <hr />
        <RoutingDemo />
      </div>
    </BrowserRouter>
  );
}

export default App;