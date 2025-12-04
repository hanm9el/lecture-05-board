import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Container, type Post } from "./Home.tsx";
import styled from "styled-components";

const BackButton =styled(Link)`
    text-decoration: none;
    color: #444;
    margin-bottom: 20px;
    display: inline-block;
    
    &:hover {
        color: #0077ff;
    }
`;

const Title = styled.h2`
    margin-bottom: 16px;
`;

const Body = styled.p`
    line-height: 1.5;
    color: #555;
`;

function Detail() {
    // 1. state 를 무엇을 잡아서 해야하는가?
    const [loading, setLoading] = useState(true);

    // 1. state의 타입을 Post로 지정하는 순간, 4개의 프로퍼티를 갖는 객체만 저장 가능
    //    그렇기 때문에 초기값도 4개의 프로퍼티를 만족해야 해짐 -> 타입을 만족시켜 주면 됨
    // 2. state의 타입을 Post | null 로 두가지가 가능하도록 만드는 방법
    const [post, setPost] = useState<Post | null>(null);

    // react-router가 App에서 라우팅 처리를 할 때 주소를 확인하여
    // 우리가 /detail/뭐뭐뭐 라고 들어올때의 뭐뭐뭐 를
    // :id 로 하겠다고 했기 때문에
    // useParams() 를 통해 꺼내서 쓸 수 있음
    const { id } = useParams();

    // 2. fetch 작업에 대한 코드 작성
    // https://jsonplaceholder.typicode.com/posts/${id}
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then((response) => response.json())
            .then((data: Post) => {
                setPost(data);
                setLoading(false);
            });
    }, []);

    // 3. typescript 이기 때문에 받아오는 데이터에 대해 확인하여 타입을 작성 해서 입혀줌

    // 4. 화면을 출력해줘야함

    if (loading) {
        return <Container>Loading...</Container>;
    }
    if (!post) {
        return <Container>Not Found</Container>;
    }

    return (
        <Container>
            <BackButton to={"/"}>&larr; 목록으로</BackButton>
            <Title>{post.title}</Title>
            <Body>{post.body}</Body>
        </Container>
    );
}

export default Detail;
