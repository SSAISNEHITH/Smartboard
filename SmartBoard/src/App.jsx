import { BrowserRouter, Route, Routes } from "react-router-dom";

import Index from "./Pages/Index";
import NotFound from "./Pages/NotFound";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
import ViewLogin from "./Pages/ViewLogin";
import FileExplorer from "./Pages/FileExplorer";
import SmartBoard from "./Pages/SmartBoard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/view-login" element={<ViewLogin />} />
        <Route path="/explorer" element={<FileExplorer />} />
        <Route
          path="/smartboard/:folderId/:topicId"
          element={<SmartBoard />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;