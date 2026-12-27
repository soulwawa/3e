import Link from "next/link";
import { profile } from "@/data/profile";
import { Icon } from "./Icon";

export default function Hero() {
  return (
    <section id="about" aria-labelledby="name">
      <div className="intro">
        <div>
          <h1 id="name">{profile.name}<span className="name-dot" aria-hidden="true" /> <span>백엔드 개발자</span></h1>
          <div className="by-role">개발 경력 7년 이상 <span aria-hidden="true">/</span> Java·Spring Boot, Python</div>
        </div>
        <p>커머스·물류·키즈 플랫폼에서 고객용 API와 운영 시스템을 개발했습니다. 지금은 상품 적재·분석부터 판매자용 API, AWS 배포와 장애 복구까지 맡고 있습니다.</p>
      </div>
      <div className="highlights">
        <Link href="/projects/nolbal">
          <span>놀이의발견 · 백엔드 파트장 <Icon name="arrow" /></span>
          <strong>누적 회원 약 108만 명</strong>
          <p>CRM과 정산, 입점 업체 서비스, DevOps를 담당하는 백엔드 파트를 이끌었습니다.</p>
          <small>2021년 말 기준 키즈 플랫폼 규모</small>
        </Link>
        <Link href="/projects/memopan">
          <span>기존 매모판 · 전체 인프라 비용 <Icon name="arrow" /></span>
          <strong>약 40% 절감에 기여</strong>
          <p>DevOps 공백기에 미사용 서버를 정리하고 새 담당자와 서버 자원·캐시 구성을 조정했습니다.</p>
          <small>Node.js 서비스 운영 당시 팀 성과</small>
        </Link>
        <Link href="/projects/memopan#sync">
          <span>매모판 · 대형 계정 상품 동기화 <Icon name="arrow" /></span>
          <strong>수 시간 <span>→</span> 수 분</strong>
          <p>같은 파일이 중복 처리되는 원인을 찾아 상품 조회 방식과 범위, 삭제 조건을 함께 바꿨습니다.</p>
          <small>동일 환경·파일 · 변경 전 반복 측정, 변경 후 1회</small>
        </Link>
      </div>
    </section>
  );
}
