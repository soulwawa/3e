---
title: "알고퀵"
headline: "온라인 배송 접수와 물류 서비스 운영"
description: "출발지와 도착지, 차량과 배송품을 선택해 퀵서비스를 신청하는 고객용 웹과 접수 내역을 다루는 관리자 화면을 개발했습니다."
images: ["/static/project/algolab/algoquick.png"]
imageCaption: "알고퀵 온라인 접수 화면. 출발지와 도착지, 차량과 배송품을 선택하면 오른쪽에서 접수 조건을 확인할 수 있습니다."
---

알고랩의 라스트마일 물류 서비스 **알고퀵**에서 웹 화면과 백엔드를 개발하고 AWS 운영을 맡았습니다.

## 배송 조건을 입력하는 고객과 접수 내역을 다루는 운영자

같은 출발지와 도착지라도 편도인지 왕복인지, 어떤 차량으로 무엇을 보낼지에 따라 접수 조건이 달라집니다. 고객은 온라인에서 조건을 선택하고 요금을 확인합니다. 저는 고객용 웹과 사내 관리자 화면을 Vue와 React로 개발했습니다.

## 웹 요청부터 서비스 운영까지

Django로 REST API를 개발하고, Graphene-Django와 Hasura를 활용해 GraphQL로도 데이터를 제공했습니다. 별도의 Python 마이크로서비스는 Sanic과 Peewee로 구현했습니다.

AWS에서 EC2의 Docker 컨테이너와 RDS의 PostgreSQL을 운영했습니다. 배포는 CodePipeline으로 관리했고, 서비스 로그는 ELK로 관리했습니다.
