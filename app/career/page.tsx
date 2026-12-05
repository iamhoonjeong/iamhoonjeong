import Link from "next/link";
import Image from "next/image";
import Header from "@/src/ui/Header";
import CareerHistody from "@/src/ui/CareerHistory";

export default function Career() {
  const history = [
    {
      title: "Pitch Peanut(캐나다)",
      role: "Software Engineer",
      period: "Jul 2024 - Nov 2026",
      location: "Vancouver, Canada",
      whatIDid: [
        `■ 카메라 모션 감지 AI/ML 라이브러리 연구·개발`,
        `신체적 약자도 웹앱을 제약 없이 이용할 수 있도록 카메라 기반 모션 인식으로 웹을 제어하는 머신러닝 소프트웨어를 연구 개발했습니다. TensorFlow 머신러닝 모델을 활용해 카메라로 다양한 신체 부위의 움직임을 실시간 감지하고, 이를 웹앱 조작을 위한 입력 인터페이스로 변환하도록 구현했습니다. 캐나다 현지에서 누구도 소외되지 않아야 한다는 가치 아래, 기술이 사람에게 실질적인 도움을 줄 수 있는 접근성 높은 웹 제어 환경을 만들었습니다. React 등 모던 웹앱에 라이브러리를 적용했을 때 프레임 드랍을 잡는 데 어려움이 있었으나, 웹워커 분리와 스로틀링·디바운싱 및 상태 업데이트 최소화로 연산 부하와 렌더링 간섭을 줄여 안정적인 제어 환경을 구현했습니다.`,
      ],
    },
    {
      title: "IBM",
      role: "Application Developer",
      period: "Oct 2022 - Nov 2023",
      location: "Seoul, South Korea",
      whatIDid: [
        `■ SK렌터카 웹사이트 모더나이제이션`,
        `SK렌터카의 기존 레거시 웹 환경에서 발생하는 높은 유지보수 비용과 구조적 한계를 개선하기 위한 프론트엔드 모더나이제이션 프로젝트를 리드했습니다. 핵심 과제로 Next.js 마이그레이션과 함께 여러 서비스에 일관되게 적용할 수 있는 공통 UI 컴포넌트 아키텍처 표준화를 주도했습니다. 또한 8GB 메모리로 제한된 리소스 환경에서 빌드 파이프라인 효율을 개선해 안정적인 개발 환경을 구축했으며, UI 초기 로딩 시간 80% 및 배포 소요 시간 66% 단축이라는 가시적인 성능 개선을 달성했습니다.`,
        `···`,
        `■ KB국민은행 예적금 프로모션 시스템 개발`,
        `KB국민은행 고객 대상 예적금 프로모션 시스템을 개발·배포했습니다. 클라이언트는 JavaScript·HTML·CSS, 백엔드는 Java·Spring 스택으로 구축했습니다. 수월한 진행을 예상했으나 금융권 특성상 IT·데이터 거버넌스 기준이 매우 까다로워, 단순한 로직까지 다중 검증을 거치고 웹 접근성 요건도 철저히 준수하며 개발을 진행했습니다. 이 과정에서 KB국민은행 서버·코어 팀과 긴밀히 협업하며 엔터프라이즈 환경의 개발 프로세스를 체득했고, 속도와 안정성 사이에서 합리적인 우선순위를 판단해 완수하는 역량을 길렀습니다.`,
      ],
    },
    {
      title: "smallticket",
      role: "Software Engineer",
      period: "May 2021 - Jul 2022",
      location: "Seoul, South Korea",
      whatIDid: [
        `■ 배달의민족 라이더 분 단위 보험 시스템 개발`,
        `배달의민족 라이더의 운행 유연성을 높이기 위해 기존 시간 단위 보험 상품 체계를 분 단위로 전환하는 시스템 개발이 필요했습니다. 이에 대응해 라이더가 이용하는 웹앱은 React, 사내 CRM 확장에는 Thymeleaf 스택을 적용했습니다. 기존의 시간 단위 모델에서 분 단위 모델로 전환함으로써 라이더가 실제 운행 시간에 맞춰 유연하게 이용할 수 있도록 편의성을 크게 개선했습니다. 그 결과 스몰티켓의 써드파티 보험 가입률을 크게 높이는 성과로 이어졌습니다.`,
        `···`,
        `■ 문서 인식 처리 프로그램 개발(OCR)`,
        `보험처리 담당자들의 반복적인 수기 입력으로 인한 효율성 저하 문제가 사내에 대두되었습니다. 이 문제를 해결하기 위해 TensorFlow 기반 OCR 기술을 채택하고 React 프론트엔드 클라이언트 위에서 스캔한 서류를 자동으로 데이터화하는 변환 기능을 개발했으며, 주요 정보를 자동으로 추출해 DB에 입력하도록 구현했습니다. 이를 통해 데이터 입력 업무를 간소화하고 문서 처리 시간을 대폭 단축하며 반복 공수를 줄였습니다.`,
      ],
    },
    {
      title: "Oneday Dental Clinic",
      role: "Software Engineer",
      period: "Mar 2019 - Jun 2020",
      location: "Seoul, South Korea",
      whatIDid: [
        `* 사업 확장에 따른 주식회사원데이덴탈 퇴사·원데이치과의원 재입사(근무지 동일)`,
        `■ 치기공 시스템 개발·연동 및 유지보수`,
        `사내 기공소를 운영하는 대형 치과 환경에서 치과와 기공소 사이에 업무·소통 간극이 존재해 이를 해소할 전용 프로그램이 필요했습니다. 이 간극을 줄이기 위해 Java·Spring 백엔드와 JavaScript·HTML/CSS 프론트엔드 스택으로 치과 기공사용 주문 시스템을 개발했습니다. 이를 통해 보철 제조 공정을 효율화하고 생산 소요 시간을 2일 이상 단축했으며 고객 편의성을 대폭 높였습니다.`,
      ],
    },
    {
      title: "Oneday Dental",
      role: "Software Engineer",
      period: "Jun 2018 - Mar 2019",
      location: "Seoul, South Korea",
      whatIDid: [
        `■ 웹 CRM 소프트웨어 개발 및 유지보수`,
        `Java·Spring 백엔드와 JavaScript·HTML/CSS 프론트엔드 스택으로 텔레마케팅 CRM 시스템을 개발하고, 텔레마케터가 실제로 사용하는 웹 인터페이스를 구축하며 실무 개발의 첫걸음을 내디뎠습니다. 당시 주니어로서 아는 것보다 모르는 것이 훨씬 많았고, 설계와 구현 전반에서 잦은 시행착오를 겪었습니다. 부족함 속에서도 실제 사용자 피드백을 바탕으로 기능을 다듬고 보완하며, 현업 요구사항을 읽고 실무에 맞춰 개선하는 감각을 익혔습니다.`,
      ],
    },
    {
      title: "Brownhaus",
      role: "Designer",
      period: "May 2017 - Dec 2017",
      location: "Seoul, South Korea",
      whatIDid: [
        `■ 이케아 원두 패키지 디자인 개발`,
        `이케아 원두 패키지 디자인 개발 및 제품 캠페인 미디어 콘텐츠 편집`,
        `···`,
        `■ 카페 개인 사업자 대상 브랜드·디자인 컨설팅`,
        `카페 개인 사업자 대상 맞춤형 브랜드 기획 및 시각 디자인 컨설팅 제공`,
      ],
    },
    {
      title: "ArtZoo",
      role: "Project Manager",
      period: "Oct 2015 - Jun 2016",
      location: "Gwangju, South Korea",
      whatIDid: [
        `■ 국립아시아문화전당 개막식 공연 프로젝트 관리`,
        `해외 초청 아티스트 계약 조건 협의·체결 및 입출국·공연·체류 스케줄 통합 관리 및 현장 기상·동선·시간 제약을 반영한 거리 공연 타임테이블 및 운영 안정성 확보`,
        `···`,
        `■ 광주 양림동 예술 거리 조성 사업 진행`,
        `매월 지역 아티스트 참여 공연·플리마켓 기획 및 운영·현장 일정 조율`,
      ],
    },
  ];

  return (
    <main className="overflow-hidden animate-fadeIn">
      <Header categoryOrder="category3" title="CAREER" />
      <div className="flex justify-center bg-category4 pt-6">
        <Link
          href={"https://www.linkedin.com/in/iamhoonjeong/"}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Image
            className="w-8 sm:w-10 mr-3"
            src="/images/icon-linkedin.svg"
            width={0}
            height={0}
            alt="linkedin icon"
          />
        </Link>
        <Link href={"mailto:iamhoonjeong@gmail.com"}>
          <Image
            className="w-8 sm:w-10"
            src="/images/icon-mail.svg"
            width={0}
            height={0}
            alt="email icon"
          />
        </Link>
      </div>
      <section className="w-full flex flex-col items-center bg-category4 pb-16 sm:pb-24 overflow-hidden">
        {history.map((value, index) => {
          return (
            <CareerHistody
              key={`career-${index}`}
              title={value.title}
              period={value.period}
              role={value.role}
              location={value.location}
              whatIDid={value.whatIDid}
            />
          );
        })}
      </section>
    </main>
  );
}
