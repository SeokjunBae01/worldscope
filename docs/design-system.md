# WorldScope Design System (Set 3 - Dark Theme)

## 1. Overview
이 디자인 시스템은 `WorldScope`의 `Set 3` 모형에서 파생되었으며, `docs/design_sample.webp`의 분위기를 참조하여 제작되었습니다. **다크 테마, 현대적이고 깔끔하며 기술적인 느낌**을 강조합니다. UI/UX 작업 시 일관된 디자인 언어를 유지하기 위한 지침으로 사용됩니다.

**주요 원칙:**
*   **Minimalism**: 불필요한 요소는 제거하고 핵심 정보 전달에 집중.
*   **Clarity**: 어두운 배경 위에서도 정보 가독성 최우선.
*   **Modern & Techy**: 미래 지향적이고 세련된 시각적 경험 제공.

## 2. Colors
주요 색상은 어두운 배경에 대비되는 밝은 파란색 계열의 악센트와 다양한 회색 톤을 활용합니다.

| 분류           | Hex/Tailwind Class  | 설명                                       |
| :------------- | :------------------ | :----------------------------------------- |
| **Primary BG** | `#1a202c` (`bg-gray-900` 유사) | 전반적인 애플리케이션 배경색.              |
| **Secondary BG** | `#2d3748` (`bg-gray-800` 유사) | 헤더, 카드, 지도 배경 등 주요 컴포넌트 배경. |
| **Accent Blue** | `text-blue-400`     | 주요 제목, 아이콘 등 강조 색상.            |
| **Button Blue** | `bg-blue-600`       | CTA 버튼의 배경색.                         |
| **Text Primary** | `text-gray-100`     | 일반적인 텍스트 색상.                      |
| **Text Secondary**| `text-gray-300`, `text-gray-400` | 보조 텍스트, 설명 등에 사용.                |
| **Text Lightest**| `text-gray-50`      | 매우 밝은 텍스트 (e.g., 메인 페이지 제목). |
| **Border/Divider**| `border-gray-700`, `border-gray-600`, `border-bottom: 1px solid #4a5568` | 구분선, 입력 필드 테두리.                 |

## 3. Typography
`Inter` 폰트 또는 시스템의 기본 `sans-serif` 폰트를 사용하여 현대적이고 읽기 쉬운 텍스트를 제공합니다.

*   **Font Family**: `font-family: 'Inter', sans-serif;`
*   **Main Title (H1)**: `text-6xl md:text-7xl font-extrabold text-blue-400`
    *   사용처: 랜딩 페이지 서비스 이름
*   **Page Title (H2)**: `text-4xl font-bold text-gray-50`
    *   사용처: 메인 페이지 섹션 제목
*   **Section Title (H3)**: `text-2xl font-semibold text-gray-200`
    *   사용처: 지도, 헤드라인 섹션 제목
*   **Card Title (H4)**: `text-xl font-bold text-[color]` (blue, green, red 등)
    *   사용처: 국가별 헤드라인
*   **Body Text**: `text-gray-100` (기본), `text-gray-300` (설명)
*   **Button Text**: `text-xl md:text-2xl font-extrabold text-white`

## 4. Components

### 4.1. Buttons
주요 CTA 버튼은 발광 효과와 호버 인터랙션을 포함하여 사용자 주의를 끕니다.
*   **Primary Button**:
    *   **Base**: `inline-block bg-blue-600 text-white font-extrabold py-4 px-10 rounded-full text-xl md:text-2xl`
    *   **Hover**: `hover:bg-blue-700 transform hover:scale-105 transition duration-300`
    *   **Effect**: `glow-button` (커스텀 CSS: `box-shadow: 0 0 10px rgba(59, 130, 246, 0.5), 0 0 20px rgba(59, 130, 246, 0.3);`)
*   **Secondary Button (Login)**:
    *   **Base**: `bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg`
    *   **Hover**: `hover:bg-blue-700`
    *   **Effect**: `glow-button` (약간 약한 버전의 `box-shadow`)

### 4.2. Cards
정보를 그룹화하는 데 사용되며, 부드러운 그림자 효과로 깊이감을 줍니다.
*   **Base**: `card-bg rounded-xl p-6`
    *   `card-bg` (커스텀 CSS: `background-color: #2d3748;`)
    *   **Shadow**: `box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.1);`

### 4.3. Header
어두운 배경색과 하단 테두리로 본문과 구분됩니다.
*   **Base**: `header-bg p-5 flex items-center justify-between sticky top-0 z-10`
    *   `header-bg` (커스텀 CSS: `background-color: #2d3748; border-bottom: 1px solid #4a5568;`)

### 4.4. Input Fields
다크 테마에 맞춰 배경색, 텍스트색, 테두리색을 조정하고 포커스 시 강조 효과를 줍니다.
*   **Date Picker**: `bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500`

## 5. Effects & Animations

### 5.1. Glow Effects
텍스트 및 버튼에 적용되어 시각적 흥미와 강조를 제공합니다.
*   **Text Glow (`.glow-text`)**: `text-shadow: 0 0 5px rgba(59, 130, 246, 0.5), 0 0 10px rgba(59, 130, 246, 0.3);`
*   **Button Glow (`.glow-button`)**: `box-shadow: 0 0 10px rgba(59, 130, 246, 0.5), 0 0 20px rgba(59, 130, 246, 0.3);` (더 강한 버전) 또는 `box-shadow: 0 0 8px rgba(59, 130, 246, 0.4), 0 0 15px rgba(59, 130, 246, 0.2);` (약간 약한 버전)

### 5.2. Entry Animations
페이지 로드 시 요소들이 부드럽게 나타나 사용자 경험을 향상시킵니다.
*   **Fade In (`.animate-fade-in`)**: `opacity`가 0에서 1로 1초 동안 부드럽게 전환.
*   **Slide In Up (`.animate-slide-in-up`)**: `translateY`가 20px에서 0으로 이동하며 `opacity`가 0에서 1로 0.8초 동안 전환. 각 요소에 `animation-delay`를 적용하여 순차적 등장을 연출.

## 6. Responsive Strategy
데스크톱 환경을 우선적으로 설계하며, Tailwind CSS의 반응형 유틸리티 (`md:`, `lg:`)를 사용하여 다양한 화면 크기에 대응합니다. 모바일 환경에서는 레이아웃이 단순화되거나 스택 형태로 변경될 수 있습니다.

---

**참고:** 이 문서는 Tailwind CSS를 기반으로 작성되었으므로, 많은 스타일 속성들이 Tailwind 유틸리티 클래스로 대체될 수 있습니다. 커스텀 CSS는 Tailwind에서 직접 제공되지 않는 특정 효과 (예: `text-shadow` 또는 복합적인 `box-shadow`)에 집중됩니다.
