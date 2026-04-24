import { Suspense } from "react";
import MessageComponent from "./components/MessageComponent";
import "./index.css";

function fetchMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Sorry Link i can`t give credit, come back when you`ll be little richer");
    }, 2000);
  });
}

const messagePromise = fetchMessage();

function App() {
  return (
    <div className="app">
      <h1>React use() Hook</h1>

      <Suspense fallback={<p>Exploring...</p>}>
        <MessageComponent messagePromise={messagePromise} />
      </Suspense>
    </div>
  );
}

export default App;