import { useEffect, useState } from "react";

type Post = {
    userId: number;
    id: number;
    title: string;
    body: string;
};

type ApiResponse = Post[];

function Home() {
    // 1. state 를 무엇을 잡아서 해야하는가?
    // -> loading, list

    const [loading, setLoading] = useState(true);
    const [list, setList] = useState<Post[]>([]);

    // 2. fetch 작업에 대한 코드 작성
    // 글 목록 받아오는  API : https://jsonplaceholder.typicode.com/posts

    // fetch -> javascript 기본 함수. (import 불필요). 비동기 함수.
    // 비동기 함수-> const a = fetch() 로 하는게 아니라
    //             fetch().then(함수).then(함수).then(함수)  -> 메소드 체인

    // 초기 렌더링 때, 일단 실행이 되지않고 렌더링이 끝난 후 실행
    // 이 안에 기록한 것은 state의 변경 때 발생되는 리렌더링과 별개로 동작
    // 다시 실행되는 조건은 [] (의존성) 안에 잇는 것이 변경 되었을 때만
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json()) // 응답이 string -> 객체나 배열 형태로 변환

            // 화살표 함수( 매개변수: 타입): 반환타입 => {]
            // data => {}
            // data: Apiresponse => {}
            .then((data: ApiResponse) => {
                setList(data);
                setLoading(false);
            });
    }, []);

    // 3. typescript 이기 때문에 받아오는 데이터에 대해 확인하여 타입을 작성 해서 입혀줌
    // 4. 화면을 출력해줘야함

    return <>Home</>;
}

export default Home;
