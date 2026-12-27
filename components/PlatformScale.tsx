import { disclosure } from "@/data/work";
import { Icon } from "./Icon";

export default function PlatformScale() {
  return (
    <a className="scale" href={disclosure} target="_blank" rel="noopener noreferrer">
      <span>2021년 말 플랫폼 규모 · 공시 원문 <Icon name="arrow" className="h-4 w-4" /></span>
      <strong><span>누적 회원 약 108만 명</span> <span>누적 거래액 257억 원</span></strong>
    </a>
  );
}
