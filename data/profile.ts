export const profile = {
  name: "고석만",
  handle: "3ES",
  role: "Backend Engineer",
  description:
    "백엔드 개발자 고석만의 7년 이상 개발 경력. 키즈 플랫폼 백엔드 파트 운영, 커머스 서비스 내재화와 대량 데이터 처리, 의약품 유통과 물류 서비스 개발, 개인 제품 출시와 운영 경험을 소개합니다.",
  socials: [
    {
      label: "Email",
      href: "mailto:soulwawa85@gmail.com",
      icon: "mail" as const,
    },
    {
      label: "GitHub",
      href: "https://github.com/soulwawa",
      icon: "github" as const,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/%EC%84%9D%EB%A7%8C-%EA%B3%A0-a7b1b6179/",
      icon: "linkedin" as const,
    },
  ],
};

export type IconName = (typeof profile.socials)[number]["icon"];
