import { useEffect, useState } from "react";
import "./App.css";

import { toggle } from "@sosweetham/tauri-plugin-torch-api";
import { authenticate } from "@tauri-apps/plugin-biometric";
import { requestPermission, sendNotification } from '@tauri-apps/plugin-notification';

function App() {
  const [flashOn, setFlashOn] = useState(false);

  useEffect(() => { toggle(flashOn) }, [flashOn]);

  return (
    <main className="container">
      <button onClick={() => setFlashOn((flashOn) => !flashOn)}>Toggle Flash ({flashOn ? "Off" : "On"})</button>
      <button onClick={() => authenticate("몰?루")}>생체 인증</button>
      <button onClick={() => requestPermission()}>알림 권한 요청</button>
      <button onClick={() => sendNotification("몰?루")}>알림 전송</button>
    </main>
  );
}

export default App;
