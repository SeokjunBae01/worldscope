"use client";

import React, { useState } from 'react';

export default function MainDashboard() {
    const [date, setDate] = useState<string>('');

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
            <header className="bg-gray-800 border-b border-gray-700 p-5 flex flex-col md:flex-row items-center justify-between sticky top-0 z-10">
                <div className="flex items-center mb-4 md:mb-0">
                    <h1 className="text-4xl font-bold text-blue-400">WorldScope</h1>
                </div>
                <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
                    <input
                        type="date"
                        id="date-picker-alt"
                        className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                    {/* box-shadow: 0 0 8px rgba(59, 130, 246, 0.4), 0 0 15px rgba(59, 130, 246, 0.2); */}
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-300 shadow-glow-button-sm">
                        로그인
                    </button>
                </div>
            </header>

            <main className="container mx-auto mt-10 p-6 animate-fade-in">
                <h2 className="text-4xl font-bold text-gray-50 mb-8 text-center">오늘의 세계 정세 브리핑</h2>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                    <div className="lg:col-span-3 bg-gray-800 rounded-xl p-8 shadow-lg">
                        <h3 className="text-2xl font-semibold mb-6 text-gray-200">세계 지도: 주요 사건</h3>
                        <div className="w-full h-[600px] flex items-center justify-center text-xl bg-gray-800 border border-gray-700 rounded-2xl text-gray-400 relative overflow-hidden">
                            {/* Placeholder for map */}
                            <div className="absolute inset-0 bg-[url('/globe.svg')] bg-contain bg-center bg-no-repeat opacity-20"></div>
                            <p className="z-10">세계 주요 사건이 표시될 인터랙티브 지도</p>
                        </div>
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                        <h3 className="text-2xl font-semibold mb-6 text-gray-200">주요 국가 브리핑</h3>

                        <div className="bg-gray-800 p-6 rounded-xl shadow-md transition hover:shadow-lg">
                            <h4 className="font-bold text-xl text-blue-400 mb-2">미국: 기술 혁신과 규제</h4>
                            <p className="text-gray-300 text-base">새로운 반도체 법안 통과로 글로벌 기술 경쟁 심화</p>
                            <p className="text-gray-400 text-sm mt-2">#AI #경제 #정책</p>
                            <a href="#" className="text-blue-500 hover:text-blue-300 text-sm mt-3 inline-block">자세히 보기 &rarr;</a>
                        </div>

                        <div className="bg-gray-800 p-6 rounded-xl shadow-md transition hover:shadow-lg">
                            <h4 className="font-bold text-xl text-green-400 mb-2">유럽: 지속 가능한 에너지 전환</h4>
                            <p className="text-gray-300 text-base">유럽연합, 2030년 탄소 배출 목표 상향 조정 합의</p>
                            <p className="text-gray-400 text-sm mt-2">#환경 #에너지</p>
                            <a href="#" className="text-blue-500 hover:text-blue-300 text-sm mt-3 inline-block">자세히 보기 &rarr;</a>
                        </div>

                        <div className="bg-gray-800 p-6 rounded-xl shadow-md transition hover:shadow-lg">
                            <h4 className="font-bold text-xl text-red-400 mb-2">중동: 지역 안보 상황 변화</h4>
                            <p className="text-gray-300 text-base">주요국 외교 장관 회담, 긴장 완화 방안 논의</p>
                            <p className="text-gray-400 text-sm mt-2">#안보 #외교</p>
                            <a href="#" className="text-blue-500 hover:text-blue-300 text-sm mt-3 inline-block">자세히 보기 &rarr;</a>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
