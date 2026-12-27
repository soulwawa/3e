const paths = [
  {
    name: "판매자가 직접 수정",
    steps: [
      ["상품 정보 저장", "Spring Boot · 커머스 API"],
      ["상품별 메시지", "Amazon SQS"],
      ["최신 정보 조회", "Python 워커"],
    ],
    href: "#api",
  },
  {
    name: "정기 변경 파일 수신",
    steps: [
      ["변경 내역 적재", "PostgreSQL"],
      ["판매자별 메시지", "Amazon SQS"],
      ["기존 버전과 비교", "Python 워커"],
    ],
    href: "#sync",
  },
];

export default function ProductFlow() {
  return (
    <figure className="flow">
      <figcaption>두 경로로 들어오는 상품 데이터</figcaption>
      <div className="lanes">
        {paths.map(({ name, steps, href }) => (
          <div key={name}>
            <h2><a href={href}>{name}<span aria-hidden="true"> ↗</span></a></h2>
            <ol>
              {steps.map(([step, tool]) => (
                <li key={step}>
                  <strong>{step}</strong>
                  <span>{tool}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <div className="flow-end">상품 분석 · 진단 결과 갱신</div>
    </figure>
  );
}
