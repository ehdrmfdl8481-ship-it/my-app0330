import { useState } from "react"; //함수형 컴포넌트에서 state를 사용하려면 useState를 씁니다.
//부모 컴포넌트로부터 데이터를 프롭스로 전달받아 사용
function VideoCard({ title, channel, views }) {
  //좋아요 수와 클릭수를 저장하는 state, 초기값은 0.
  const [likes, setLikes] = useState(0);
  const [clicks, setClicks] = useState(0);
  //영상 카드 전체를 클릭했을 때 실행되는 함수
  const handleCardClick = () => {
    setClicks(clicks + 1); //기존 클릭수에 1을 더해 화면을 렌더링
  };
  //좋아요 버튼을 클릭했을 때 실행
  const handleLikeClick = (event) => {
    event.stopPropagation(); // 카드 클릭과 좋아요 클릭이 동시에 실행되지 않도록 막기
    setLikes(likes + 1); //기존 좋아요 수에 1을 더해 화면을 렌더링
  };
  //화면에 그려질 html(jsx) 구조반환
  return (
    <div
      onClick={handleCardClick} //카드를 클릭하면 handleCardClick 함수실행
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        cursor: "pointer", //마우스 모양 손가락으로 변경
      }}
    >
    {/* 중괄호 {}를 사용하여 자바스크립트 변수(props, state) 값을 화면에 출력*/}
      <h3>{title}</h3>
      <p>채널: {channel}</p>
      <p>조회수: {views}</p>
      <p>클릭 수: {clicks}</p>
      <p>좋아요 수: {likes}</p>
      {/* 좋아요 버튼 클릭 시 handleLikeClick 함수가 실행*/}
      <button onClick={handleLikeClick}> 좋아요</button> 
    </div>
  );
}
//영상 목록을 받아 여러개의 VideoCard로 만들어주는 컴포넌트
function VideoList({ videos }) {
  return (
    <div>
       {/* 배열의 map() 함수를 사용하여 videos 배열 안의 데이터 개수만큼 VideoCard를 반복해서 생성. */}
      {videos.map((video) => (
        <VideoCard
          key={video.id} //라액트에서 배열을 반복해서 그릴 때는 고유한 key값이 필요
          title={video.title} //각 비디오의 데이터를 VideoCard의 props로 전달
          channel={video.channel}
          views={video.views}
        />
      ))}
    </div>
  );
}
//전체화면 관리 컴포넌트
function App() {
  //현재 선택된 필터 카테고리 저장, 초기값은 전체
  const [filter, setFilter] = useState("전체");

    // 화면에 보여줄 영상 데이터 목록(배열), 각 영상마다 고유한 id와 카테고리(category)를 보유
  const videos = [
    {
      id: 1,
      title: "리액트 기초 강의",
      channel: "코딩채널",
      views: "10만",
      category: "공부",
    },
    {
      id: 2,
      title: "자바스크립트 완벽 정리",
      channel: "개발자TV",
      views: "25만",
      category: "자바스크립트",
    },
    {
      id: 3,
      title: "프론트엔드 취업 로드맵",
      channel: "코딩랩",
      views: "5만",
      category: "취업",
    },
    {
      id: 4,
      title: "React props 쉽게 이해하기",
      channel: "리액트쌤",
      views: "8만",
      category: "공부",
    },
  ];
  // 필터 상태(state)에 따라 보여줄 영상 목록을 걸러냅니다(필터링).
  // 삼항 연산자 (조건 ? 참일때 : 거짓일때)를 사용했습니다.
  const filteredVideos =
    filter === "전체" 
      ? videos // 필터가 "전체"면 videos 원본 배열 전체를 그대로 사용합니다.
      : videos.filter((video) => video.category === filter); // "전체"가 아니면 해당 카테고리와 일치하는 영상만 뽑아내어 새로운 배열을 만듭니다.

  // App 컴포넌트가 화면에 그릴 내용을 반환합니다.
  return (
    <div style={{ padding: "20px" }}>
      <h1> 추천 영상</h1>
      
      {/* 필터 버튼들을 모아둔 영역입니다. */}
      <div style={{ marginBottom: "20px" }}>
        {/* 버튼을 클릭하면 setFilter를 통해 상태값을 변경합니다. 상태가 변경되면 App 컴포넌트가 다시 렌더링됩니다. */}
        <button onClick={() => setFilter("전체")}>전체</button>
        <button onClick={() => setFilter("공부")} style={{ marginLeft: "8px" }}>
          공부
        </button>
        <button onClick={() => setFilter("자바스크립트")} style={{ marginLeft: "8px" }}>
          자바스크립트
        </button>
        <button onClick={() => setFilter("취업")} style={{ marginLeft: "8px" }}>
          취업
        </button>
      </div>
      
      {/* 현재 선택된 필터가 무엇인지 텍스트로 보여줍니다. */}
      <p>현재 필터: {filter}</p>
      
      {/* 필터링이 완료된 배열(filteredVideos)을 VideoList 컴포넌트에 전달하여 화면에 그리게 합니다. */}
      <VideoList videos={filteredVideos} />
    </div>
  );
}

export default App; // 다른 파일에서 App 컴포넌트를 불러와 사용할 수 있도록 내보냅니다.