import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home.tsx";
import Detail from "./pages/Detail.tsx";

function App() {
    // routing 처리
    // 1. BrowserRouter -> Provider(제공자) 를 먼저 호출해야 함
    // 2. 실제로 Route 처리를 하는 부분을 Routes로 또 다시 감사줌
    // 3. 실제 Route 처리를 해주기 위해 Route 컴포넌트를 사용하며, 그 속성은 path와 element로 구성됨
    return (
        <BrowserRouter>
            <Routes>
                <Route path={"/detail/:id"} element={<Detail />} />
                <Route path={"/"} element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
