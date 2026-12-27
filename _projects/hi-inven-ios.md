---
title: "안녕재고 · iOS"
description: "가족이 종이에 적던 재고를 iPhone에서 말하듯 기록하는 앱입니다."
site: "https://apps.apple.com/kr/app/id6802033161"
period: "2026 – 현재"
skill:
  backend: "서버 없이 기기 내 저장 (SwiftData)"
  frontend: "Swift · SwiftUI · Apple Foundation Models"
  operation: "App Store Connect · 로컬 알림 · Live Activity"
images:
  [
    "/static/project/hi-inven-ios/01-chat-add.jpg",
    "/static/project/hi-inven-ios/02-home.jpg",
    "/static/project/hi-inven-ios/04-inventory.jpg",
    "/static/project/hi-inven-ios/05-live-activity.jpg",
  ]
link: "https://hi-inven.com"
---

[초기 안녕재고](/projects/hi-inven)는 가족이 종이에 적던 재고를 웹과 휴대폰에서 함께 보는 서비스였습니다. iPhone용으로 다시 기획하면서는 품목을 하나 등록하기 위해 이름과 수량, 장소, 기한을 따로 입력하는 부담을 줄이고 싶었습니다.

한 문장으로 입력한 재고를 기기에서 해석하도록 Apple Foundation Models를 선택했습니다. 대화를 외부 AI 서버로 보내지 않고 SwiftData에 재고를 저장합니다.

기기별로 지원하는 기능이 달라 기본 재고 관리와 기한 알림은 iOS 18부터 동작하도록 분리했습니다. 대화 입력은 지원되는 iOS 26 이상 기기에서 제공합니다.

AI 에이전트를 활용해 개발하고 2026년 9월 App Store에 출시했습니다.
