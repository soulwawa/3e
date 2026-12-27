---
title: "얼마였지?"
description: "배송비와 혜택까지 반영한 개당 가격을 지난 구매와 비교합니다."
site: "https://apps.apple.com/kr/app/id6768031093"
period: "2026.04 – 현재"
skill:
  backend: "Supabase (Postgres · Auth · RLS)"
  frontend: "Swift, SwiftUI (iOS 17+)"
  operation: "App Store Connect, GitHub Pages"
images:
  [
    "/static/project/price-recall/01_product_list.png",
    "/static/project/price-recall/02_product_detail.png",
    "/static/project/price-recall/03_price_record_form.png",
    "/static/project/price-recall/04_price_history.png",
  ]
link: "https://pricerecall.com"
---

같은 상품도 묶음 수량과 배송비, 할인 조건이 달라지면 결제 금액만으로는 지난번보다 싼지 알기 어렵습니다. 구매 이력에서 바로 비교할 수 있도록 실제 지불한 비용을 수량으로 나눈 **개당 가격**을 기준으로 삼았습니다.

SwiftUI 앱에서 Supabase로 구매 이력을 관리합니다. 같은 상품의 규격이 바뀌어도 지난 단가가 달라지지 않도록 현재 상품 정보와 구매 당시 수량을 구분했습니다.

AI 에이전트와 개발해 2026년 5월 출시했습니다. 심사 과정에서 계정 탈퇴 기능을 보완했고, 출시 후에는 묶음 단위 구매를 지원했습니다. 업데이트 전에는 이전 구매 기록을 수정해도 당시 단가가 유지되는지 실제 iPhone에서 검증했습니다.
