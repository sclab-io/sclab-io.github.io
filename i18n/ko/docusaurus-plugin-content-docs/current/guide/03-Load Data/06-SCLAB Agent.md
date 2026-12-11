---
title: SCLAB Agent
tags:
  - DATA
  - API
  - IOT
  - Agent
---

**SCLAB Agent**는 고객의 데이터베이스 옆에 설치하는 작은 프로그램입니다. 데이터베이스를 인터넷에 열지 않고도 SCLAB이 데이터를 안전하게 읽을 수 있게 해 줍니다.

:::tip 용어
- **Agent(에이전트)**: 고객 네트워크 안에서 동작하는 도우미 프로그램.
- **SQL**: 데이터베이스에 데이터를 요청하는 언어.
- **서버 호스트 / Key**: 에이전트의 주소와, SCLAB이 에이전트와 통신해도 된다는 것을 증명하는 비밀 키.
:::

## 에이전트 등록 단계

1. 에이전트를 설치하고(아래 **Agent 설치** 참고) 호스트 주소와 키를 확인합니다.
2. 편집기 상단 메뉴에서 **데이터 에이전트**를 클릭하면 **에이전트 목록**이 열립니다.

![에이전트 목록](./agent-01-list.png)

3. **추가**를 클릭하면 **에이전트 추가** 창이 열립니다.

![에이전트 추가](./agent-02-add.png)

4. **에이전트 이름**, **서버 호스트**, **Key**를 입력하고 **Save**를 누릅니다.
5. 사용하려면 **데이터 편집기**에서 **Agent** 데이터 항목을 추가하고([데이터 편집기](./00-Data%20editor%20overview.md) 참고) 에이전트를 고른 뒤 SQL 쿼리를 작성합니다. 결과는 다른 데이터처럼 사용합니다.

이 화면의 **개발자 문서** 링크에 기술 상세 내용이 있습니다.

## 기능

- 고객의 데이터 베이스에 SQL 쿼리를 이용해서 스크랩으로 데이터를 가져올 수 있습니다.
- AI를 통해 SQL을 잘 모르더라도 쉽게 이용 가능합니다.
- MySQL, Postgres, SQL Server, SAP HANA, ORACLE, Trino, ODBC, ALTIBASE, Snowflake, Databricks 등 다양한 데이터 소스에 접속할 수 있습니다.

![SCLAB Agent](./supportdb.png)

- MQTT 프로토콜을 이용해 주기적으로 SQL을 실행하고 데이터를 가지고 올 수 있습니다.
- HTTPS 프로토콜을 이용해 통신하기 때문에 안전합니다.
- 소스코드가 공개 되어있어 직접 커스터마이징이 가능합니다.
- [https://github.com/sclab-io/sclab-agent](https://github.com/sclab-io/sclab-agent)

## Agent 설치

- Docker를 이용해서 손쉽게 설치할 수 있습니다.
- [https://hub.docker.com/r/sclabio/sclab-agent](https://hub.docker.com/r/sclabio/sclab-agent)

## SCLAB Agent Data Flow

![SCLAB Agent Data Flow](./Agent.png)
