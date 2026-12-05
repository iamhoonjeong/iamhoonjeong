"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/src/ui/Header";

export default function Blog() {
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  useEffect(() => {
    if (!isPopupOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsPopupOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPopupOpen]);

  return (
    <main className="overflow-hidden animate-fadeIn text-center pb-24 bg-category1">
      <Header categoryOrder="category4" title="ARTWORK" />
      <div className="flex justify-center bg-category1 pt-6">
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
      <div className="flex justify-center bg-category1 pt-6">
        <Image
          className="w-4/5"
          src="/images/artwork1.png"
          width={1440}
          height={7287}
          alt="linkedin icon"
        />
      </div>
      {/* {process.env.NODE_ENV === "development" && (
        <div className="h-full bg-category1">
          {new Array(10).fill("a").map((a, i) => {
            return (
              <div
                key={i}
                className="w-full flex flex-col items-center bg-category1 overflow-hidden"
              >
                <Link href={"/blog/create-canvas"}>
                  <div
                    style={{ width: "80dvw", maxWidth: "800px" }}
                    className="text-white hover:text-category4 text-left mt-4 pb-4 sm:mt-6 sm:pb-6 border-b text-2xl sm:text-4xl font-black"
                  >
                    How to Create Canvas how many particels put in the canvas?
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )} */}
      <div className="h-full flex justify-center bg-category1 pt-6 text-4xl text-category4 font-black">
        UNDER CONSTRUNTION
      </div>

      {isPopupOpen && (
        <div className="fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 bg-category1 px-6 py-4 rounded-3xl flex flex-col w-1/2 min-w-[300px] md:w-1/4">
          <p className="text-sm sm:text-base font-medium mt-4 text-white text-left">
            {`디자이너로 재직 당시 작업한 프로젝트들을 모아둔 공간입니다.`}
          </p>
          <p className="text-sm sm:text-base font-medium mt-4 text-white text-left">
            {`하이 컨셉부터 제품 상세페이지까지, 기획한 의도를 사용자에게 정확히 전달하는 것이 제 첫 번째 원칙입니다. 디자인이 생각을 전하는 매체로서 어떻게 쓰였는지 살펴봐 주세요.`}
          </p>
          <p className="text-sm sm:text-base font-medium mt-4 text-white text-left">
            {`기술 역시 디자인처럼, 명확한 전달을 위해 치밀하게 계획되어야 한다고 생각합니다.`}
          </p>
          <button
            type="button"
            className="rounded-sm bg-category2 text-sm text-black transition w-fit p-1 mt-4 text-black pl-4 pr-4 hover:bg-category4 "
            aria-label="팝업 닫기"
            onClick={() => setIsPopupOpen(false)}
          >
            닫기
          </button>
        </div>
      )}
    </main>
  );
}
