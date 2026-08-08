/**
 * 서울W내과의원 서울점 - 공식 데이터베이스 
 * (프로그램 명칭 개정: "W 시그니처 커스텀 검진", 혈액/소변 검사 N종 숫자 일괄 정제, 5축 퀴즈 데이터베이스 포함)
 */

export const initialCheckupData = {
  clinicInfo: {
    name: "서울W내과의원",
    branch: "서울점 (전국 7개 지점 네트워크 1호점 본점)",
    slogan: "대한민국 100대 명의 정성웅 대표원장의 명품 AI ENAD 대장내시경 & 수액제 치료센터",
    phone: "02-871-5600",
    kakaoTalkUrl: "https://pf.kakao.com/",
    blogUrl: "http://blog.naver.com/w-medicalcenter",
    address: "서울특별시 관악구 관악로 165 홍빌딩 4층 (서울대입구역 3번 출구)",
    subwayInfo: "2호선 서울대입구역 3번 출구 도보 50m (올리브영 건물 홍빌딩 4층)",
    parkingInfo: "빌딩 오른쪽 골목 '대연 주차장' 이용 지원",
    businessHours: {
      monday: "월요일 08:30 ~ 18:30 (월요일 연장진료)",
      weekday: "화~금 08:30 ~ 17:30 (점심시간 13:00 ~ 14:00)",
      saturday: "토요일 08:30 ~ 14:00 (점심시간 없이 연속 진료)",
      sunday: "일요일 및 공휴일 휴진 (접수 마감 진료 20분 전)"
    },
    announcement: "서울W내과 수액제 치료센터 정식 오픈 | AI 대장내시경 ENAD & 맞춤 영양 수액 주사 (8.5만원)"
  },

  // 서울W내과 서울점 5대 핵심 차별성
  clinicFeatures: [
    {
      title: "최첨단 AI 대장내시경 ENAD 도입",
      subtitle: "실시간 AI 인공지능 미세 용종 감지 & 판독 보조 시스템",
      description: "최신 AI 기술인 ENAD를 도입하여 내시경 시 실시간으로 병변과 미세 용종을 분석 감지하여 99% 이상의 정밀한 조기 암 진단을 자랑합니다."
    },
    {
      title: "서울W내과 전문 수액제 치료센터",
      subtitle: "맞춤형 영양 수액 주사 & 피로회복 수액 치료 (공식 8.5만원)",
      description: "마늘주사, 백옥주사, 신데렐라주사, 감초주사, 비타민C, 태반주사, 마이어스 칵테일, 뇌혈액순환 활성화, 셀레늄 주사를 1:1 처방합니다."
    },
    {
      title: "내과 전문의 설계 W-Core 스킨부스터 미용 수액",
      subtitle: "리쥬란/리투오 시술 후 효과를 200% 극대화하는 생화학적 세포 수액",
      description: "피부 겉면 시술 후 피부 속 세포가 완벽히 반응하도록 콜라겐 교차결합 촉매와 진정, DNA 증폭 성분을 직접 공급하는 내과 전문의 맞춤 미용 수액입니다."
    },
    {
      title: "서울W내과 7개 네트워크 1호점 본점",
      subtitle: "전국 7개 네트워크를 이끄는 대표 1호점 본점의 검증된 노하우",
      description: "서울점은 전국 7개 지점 서울W내과 네트워크의 첫 시작이자 중심인 1호점 본점으로, 시사매거진 100대 명의 정성웅 대표원장이 직접 상주 집도합니다."
    },
    {
      title: "장정결제 복용 없는 당일 대장내시경",
      subtitle: "힘든 장정결제 복용 없는 편안한 원스톱 대장내시경",
      description: "더이상 힘들게 대장약(장정결제 2L/1L)을 마시지 않고, 위내시경을 통해 소장으로 직접 약을 투여하여 편안하게 당일 대장내시경을 시행합니다."
    }
  ],

  // 5축 건강 레이더 분석 퀴즈 문항
  quizQuestions: [
    {
      id: "q1_brain",
      title: "1. 뇌혈관 및 중추신경계 건강",
      subtitle: "두통, 현훈(어지럼증), 인지 기능 저하 등 중추신경계 및 뇌혈관 연관 증상이 있습니까?",
      options: [
        {
          label: "A. 특이 증상 없이 인지 기능과 신경계 상태가 양호하다.",
          value: "normal",
          axisScores: { brain: 10, heart: 5 },
          targetScore: { w_blood: 5, w_classic: 5 }
        },
        {
          label: "B. 과로 시 간헐적인 긴장성 두통이나 뒷목의 뻐근함을 느낀다.",
          value: "mild",
          axisScores: { brain: 25, heart: 15 },
          targetScore: { w_classic: 10, w_gold: 10 }
        },
        {
          label: "C. 잦은 현훈, 만성 두통이 있으며 경동맥 등 혈관 상태 확인이 필요하다고 느낀다.",
          value: "moderate",
          axisScores: { brain: 55, heart: 35 },
          targetScore: { w_premium: 15, seoul_vip: 15 }
        },
        {
          label: "D. 일시적인 구음 장애, 안면 감각 저하 혹은 인지력 감퇴를 경험하여 정밀 검사가 시급하다.",
          value: "severe",
          axisScores: { brain: 85, heart: 60 },
          targetScore: { seoul_vip: 25, seoul_plus: 25 }
        }
      ]
    },
    {
      id: "q2_gut",
      title: "2. 위장관 소화기 건강",
      subtitle: "상복부 통증, 소화불량, 배변 습관의 변화 등 위장관계 이상 증상이 있습니까?",
      options: [
        {
          label: "A. 소화 기능이 양호하며 배변 습관이 규칙적이다.",
          value: "normal",
          axisScores: { gut: 10 },
          targetScore: { w_blood: 5, w_classic: 5 }
        },
        {
          label: "B. 맵고 짠 음식을 섭취한 후 경미한 위산 역류나 복부 팽만감을 경험한다.",
          value: "mild",
          axisScores: { gut: 30 },
          targetScore: { w_classic: 10, w_gold: 10 }
        },
        {
          label: "C. 만성적인 위염 증상, 잦은 설사나 변비가 교대로 나타나며 대장 용종 가족력이 있다.",
          value: "moderate",
          axisScores: { gut: 60 },
          targetScore: { w_gold: 15, w_premium: 20 }
        },
        {
          label: "D. 원인 불명의 체중 감소, 혈변 혹은 심한 상복부 통증이 있어 위·대장 내시경 조기 진단이 필수적이다.",
          value: "severe",
          axisScores: { gut: 90 },
          targetScore: { seoul_vip: 25, seoul_plus: 25 }
        }
      ]
    },
    {
      id: "q3_liver",
      title: "3. 간 기능 및 대사 건강",
      subtitle: "만성 피로, 우상복부 불쾌감 혹은 잦은 음주로 인한 간 기능 저하가 의심됩니까?",
      options: [
        {
          label: "A. 피로감이 적고 간 기능 수치에 이상이 없으며 절주 중이다.",
          value: "normal",
          axisScores: { liver: 10, energy: 10 },
          targetScore: { w_classic: 5, w_blood: 5 }
        },
        {
          label: "B. 주 1~2회 음주를 하며, 수면 후에도 잔여 피로감이 다소 존재한다.",
          value: "mild",
          axisScores: { liver: 30, energy: 25 },
          targetScore: { w_classic: 10, w_gold: 15 }
        },
        {
          label: "C. 잦은 음주 및 과로로 인하여 심한 만성 피로를 느끼며 지방간 소견이 의심된다.",
          value: "moderate",
          axisScores: { liver: 60, energy: 45 },
          targetScore: { w_premium: 20, seoul_vip: 15 }
        },
        {
          label: "D. 우상복부 통증, 황달 기운 또는 만성 간질환 가족력이 있어 집중적인 간 기능 해독 및 정밀 검사가 요구된다.",
          value: "severe",
          axisScores: { liver: 85, energy: 65 },
          targetScore: { seoul_vip: 25, seoul_plus: 30 }
        }
      ]
    },
    {
      id: "q4_heart_energy",
      title: "4. 심혈관 및 전신 대사 증후군",
      subtitle: "고혈압, 당뇨, 고지혈증 등 대사증후군 위험 인자나 흉부 불쾌감을 겪고 계십니까?",
      options: [
        {
          label: "A. 정상 체중 및 적절한 혈압, 혈당을 유지하고 있다.",
          value: "normal",
          axisScores: { heart: 10, energy: 10 },
          targetScore: { w_blood: 10 }
        },
        {
          label: "B. 체중이 다소 증가하였고 활동 시 가벼운 숨가쁨이나 심박동 변화를 느낀다.",
          value: "mild",
          axisScores: { heart: 25, energy: 20 },
          targetScore: { w_classic: 15, w_gold: 10 }
        },
        {
          label: "C. 혈압이나 콜레스테롤 수치가 경계선에 있으며, 심혈관계 질환 예방을 위한 관리가 필요하다.",
          value: "moderate",
          axisScores: { heart: 55, energy: 40 },
          targetScore: { w_gold: 15, w_premium: 20 }
        },
        {
          label: "D. 흉부 압박감, 심한 호흡곤란이 있거나 심혈관 질환 및 대사증후군의 명확한 진단을 받은 적이 있다.",
          value: "severe",
          axisScores: { heart: 85, energy: 60 },
          targetScore: { seoul_vip: 25, seoul_plus: 25 }
        }
      ]
    },
    {
      id: "q5_immune",
      title: "5. 항산화, 면역 및 세포 기능",
      subtitle: "만성 염증, 지연성 음식물 알레르기 또는 면역력 저하 소견이 있습니까?",
      options: [
        {
          label: "A. 특별한 면역 질환 없이 전반적인 건강 상태가 양호하다.",
          value: "normal",
          axisScores: { energy: 10, gut: 5 },
          targetScore: { w_classic: 5 }
        },
        {
          label: "B. 최근 감기 등 가벼운 감염 질환에 자주 걸리거나 컨디션 저하를 체감한다.",
          value: "mild",
          axisScores: { energy: 30, liver: 15 },
          targetScore: { w_gold: 15, w_premium: 10 }
        },
        {
          label: "C. 잦은 피부 트러블, 지연성 알레르기 반응 혹은 만성적인 전신 근육통이 지속된다.",
          value: "moderate",
          axisScores: { energy: 60, gut: 30, liver: 30 },
          targetScore: { w_premium: 20, seoul_vip: 15 }
        },
        {
          label: "D. 자가면역 질환 소견, 심각한 면역력 결핍 혹은 만성 염증성 질환으로 맞춤형 항산화 수액 및 정밀 검사가 요망된다.",
          value: "severe",
          axisScores: { energy: 85, liver: 50, gut: 50 },
          targetScore: { seoul_plus: 30, seoul_vip: 20 }
        }
      ]
    },
    {
      id: "q6_thyroid",
      title: "6. 갑상선 및 내분비 호르몬 기능",
      subtitle: "급격한 체중 변화, 비정상적인 발한, 추위/더위 민감도 등 갑상선 및 내분비계 이상 증상이 있습니까?",
      options: [
        {
          label: "A. 내분비계 이상 증상이 전혀 없으며 체중 변화도 안정적이다.",
          value: "normal",
          axisScores: { energy: 10, liver: 5 },
          targetScore: { w_blood: 5, w_classic: 5 }
        },
        {
          label: "B. 최근 피로감이 증가하고 가벼운 체중 증가 또는 감소를 경험하였다.",
          value: "mild",
          axisScores: { energy: 30, liver: 20 },
          targetScore: { w_classic: 10, w_gold: 15 }
        },
        {
          label: "C. 안면 부종, 만성적인 무기력증, 탈모 혹은 생리 불순 등 명확한 호르몬 불균형 증상이 나타난다.",
          value: "moderate",
          axisScores: { energy: 60, liver: 40 },
          targetScore: { w_premium: 20, seoul_vip: 15 }
        },
        {
          label: "D. 갑상선 결절 가족력이 있거나, 심계항진 및 극심한 체중 변화를 겪어 정밀 초음파 및 호르몬 검사가 시급하다.",
          value: "severe",
          axisScores: { energy: 85, liver: 60 },
          targetScore: { seoul_plus: 25, seoul_vip: 25 }
        }
      ]
    },
    {
      id: "q7_sleep_stress",
      title: "7. 수면 품질 및 스트레스 관리",
      subtitle: "불면증, 수면 무호흡증 혹은 극심한 만성 스트레스로 인하여 인지 기능 및 활력 저하를 겪고 계십니까?",
      options: [
        {
          label: "A. 수면의 질이 우수하며 아침에 개운하게 기상한다.",
          value: "normal",
          axisScores: { brain: 10, energy: 10 },
          targetScore: { w_blood: 5, w_classic: 5 }
        },
        {
          label: "B. 스트레스로 인해 가끔 잠들기 어렵거나 수면 중간에 깨는 경우가 있다.",
          value: "mild",
          axisScores: { brain: 25, energy: 30 },
          targetScore: { w_classic: 15, w_gold: 10 }
        },
        {
          label: "C. 코골이, 수면 무호흡증이 의심되며, 주간 졸림증과 집중력 저하가 심각하다.",
          value: "moderate",
          axisScores: { brain: 55, energy: 60 },
          targetScore: { w_premium: 20, seoul_vip: 15 }
        },
        {
          label: "D. 심각한 불면증, 불안 장애, 우울감이 동반되어 뇌신경계 안정 및 자율신경계 정밀 검사가 반드시 필요하다.",
          value: "severe",
          axisScores: { brain: 85, energy: 85 },
          targetScore: { seoul_vip: 25, seoul_plus: 30 }
        }
      ]
    },
    {
      id: "q8_family_history",
      title: "8. 가족력 및 유전적 위험 요소",
      subtitle: "암, 심혈관 질환, 치매 등 중증 만성 질환에 대한 직계 가족력이 있으십니까?",
      options: [
        {
          label: "A. 직계 가족 중 중증 만성 질환이나 암 진단을 받은 분이 없다.",
          value: "normal",
          axisScores: { brain: 5, gut: 5, heart: 5, energy: 5, liver: 5 },
          targetScore: { w_classic: 5, w_blood: 5 }
        },
        {
          label: "B. 조부모 세대에서 고혈압, 당뇨 등 일반적인 대사 질환 병력이 있다.",
          value: "mild",
          axisScores: { brain: 15, gut: 15, heart: 20, energy: 15, liver: 15 },
          targetScore: { w_gold: 15, w_premium: 10 }
        },
        {
          label: "C. 부모 형제 중 심근경색, 뇌졸중 혹은 조기 발병 암 환자가 1명 이상 있다.",
          value: "moderate",
          axisScores: { brain: 30, gut: 30, heart: 35, energy: 25, liver: 25 },
          targetScore: { w_premium: 25, seoul_vip: 20 }
        },
        {
          label: "D. 직계 가족 내 다수의 암 발병 병력이나 심각한 유전성 질환 병력이 있어, 전신 정밀 검사가 권고된다.",
          value: "severe",
          axisScores: { brain: 50, gut: 50, heart: 50, energy: 50, liver: 50 },
          targetScore: { seoul_vip: 30, seoul_plus: 30 }
        }
      ]
    }
  ],

  // 장기별 전문의 스토리 & 진료 철학
  specialistStories: [
    {
      id: "stomach_colon",
      organ: "위·대장 소화기 내시경",
      badge: "세부 전문의 철학",
      doctorName: "대한민국 100대 명의 정성웅 대표원장 & 세부 전문의 의료진",
      title: "조기 암과 작은 미세 용종 하나까지 당일 즉시 절제하는 정밀 내시경",
      quote: "암은 예방과 조기 발견이 최선입니다. 힘들게 대장약을 마실 필요 없는 당일 대장내시경과 AI ENAD 시스템으로 통증 없이 안전하고 정밀하게 진단합니다.",
      storyPoints: [
        "장정결제 복용 없이 위내시경 시 소장으로 대장 약을 직접 투여하여 당일 준비 및 검사",
        "수만 건의 빅데이터 AI ENAD 인공지능이 99% 이상의 조기암/미세 용종 감지",
        "체내 150배 빠른 자가 흡수 의료용 CO2 가스를 사용하여 검사 후 복통 및 팽만감 제로",
        "시사매거진 100대 명의 정성웅 대표원장과 세부 전문의 의료진이 직접 집도하는 당일 용종 절제 원스톱 치료"
      ]
    },
    {
      id: "ultrasound_organ",
      organ: "복부·갑상선·경동맥 초음파",
      badge: "고해상도 영상 진단",
      doctorName: "내과 전문의 의료진",
      title: "대학병원급 GE LOGIQ S8 초음파로 장기 속 미세 병변까지 정밀 투시",
      quote: "초음파는 장기의 구조적 이상과 혈류 파동을 실시간으로 관찰하는 눈입니다. 갑상선 결절, 간경변, 뇌졸중 위험 요소인 경동맥 동맥경화를 선제 발견합니다.",
      storyPoints: [
        "대학병원 사양 GE Healthcare LOGIQ S8 고해상도 초음파 보유",
        "상복부(간, 담낭, 췌장, 비장, 신장) 실시간 탄성 초음파 및 혈류 도플러 측정",
        "갑상선 결절 및 결절 암 위험도 정밀 분석",
        "경동맥 정밀 초음파를 통한 뇌졸중 및 동맥경화 파동 조기 진단"
      ]
    },
    {
      id: "iv_func_organ",
      organ: "수액제 치료 & 기능의학",
      badge: "체내 생화학 케어",
      doctorName: "김동필 원장 & 정성웅 대표원장",
      title: "피부 시술 연계 스킨부스터 수액 & 맞춤 피로회복 힐링 케어",
      quote: "단순히 겉면 치료가 아닌, 체내 세포학적 코어 생화학 환경을 세팅하여 미용 시술의 효과를 200% 증폭시키고 피로를 즉각 해소합니다.",
      storyPoints: [
        "공식 영양 수액 주사 9종 (마늘, 백옥, 신데렐라, 감초, 비타민C, 태반, 마이어스, 뇌혈류, 셀레늄) 8.5만원",
        "스킨부스터(리쥬란/리투오) 시술 연계 W-Core 콜라겐 교차결합 촉매 및 DNA 증폭 미용 수액",
        "1:1 프라이빗 수액 리클라이너 체어 및 정밀 주입 인퓨전 펌프 전담 케어",
        "기능의학 6대 특화 검사 (유기산, 지연성 알레르기, NK세포, 알츠하이머, 활성산소)"
      ]
    }
  ],

  // 1. 검진 프로그램 (6개 패키지 - "W 시그니처 커스텀 검진" 개정 & N종 숫자 정제)
  programs: [
    {
      id: "w_blood",
      name: "W정밀혈액검진",
      category: "혈액 정밀",
      badge: "기초 스마트",
      recommendedFor: "20~30대 직장인 및 기본 정밀 혈액 상태 점검을 원하시는 분",
      originalPrice: 220000,
      price: 160000,
      summary: "기초 신체계측 + 정밀 혈액 및 소변 검사 + 암표지자 기초 집중 검진",
      description: "간기능, 신장기능, 췌장기능, 지질, 당뇨, 빈혈, 통풍 및 암표지자를 정밀 채혈하여 체내 만성 질환 위험 요소를 신속 파악합니다.",
      estimatedTime: "약 1시간 소요",
      includedCategoryCounts: {
        blood: "정밀 혈액/소변 검사",
        endoscopy: "미포함",
        ultrasound: "미포함"
      },
      baseItems: [
        "기초 체격/비만도 (키, 체중, BMI, 허리둘레)",
        "시력, 청력, 혈압 측정 및 안압/안저 검사",
        "정밀 혈액 검사 (간기능, 신장, 지질, 혈당, 전해질, 면역)",
        "암표지자 혈액 검사 (간암, 대장암, 췌장암)",
        "소변 정밀 검사",
        "흉부 X-ray & 심전도(ECG) 검사"
      ],
      defaultSelectableIds: ["sedation_stomach", "thyroid_ultrasound"]
    },
    {
      id: "w_classic",
      name: "W 클래식 검진",
      category: "기초/소화기",
      badge: "가성비 추천",
      recommendedFor: "30~40대 및 위내시경과 복부/갑상선 초음파를 기본 점검하고 싶으신 분",
      originalPrice: 420000,
      price: 300000,
      summary: "위내시경(수면) + 헬리코박터균 검사 + 복부초음파 + 갑상선초음파 패키지",
      description: "HD 조기 위암 진단 내시경과 상복부, 갑상선 초음파를 결합하여 소화기와 갑상선 건강을 정밀 점검합니다.",
      estimatedTime: "약 1시간 30분 소요",
      includedCategoryCounts: {
        blood: "정밀 혈액/소변 검사",
        endoscopy: "위내시경(수면) 포함",
        ultrasound: "복부 + 갑상선"
      },
      baseItems: [
        "위내시경 (수면 마취 관리료 포함)",
        "헬리코박터균 정밀 검사 (CLO test)",
        "상복부 정밀 초음파 (간, 담낭, 췌장, 비장, 신장)",
        "갑상선 정밀 초음파 (결절, 갑상선암 조기발견)",
        "기초 체격, 혈압, 안과, 청력, 심전도, 흉부X선",
        "정밀 혈액 검사 및 암표지자 검사"
      ],
      defaultSelectableIds: ["colon_endoscopy", "carotid_ultrasound"]
    },
    {
      id: "w_gold",
      name: "W 정밀(골드) 검진",
      category: "소화기 정밀",
      badge: "베스트셀러",
      recommendedFor: "위 및 대장 용종 정밀 검진과 복부/갑상선 초음파를 함께 원하시는 분",
      originalPrice: 620000,
      price: 450000,
      summary: "위내시경(수면) + AI ENAD 대장내시경(수면/CO2) + 헬리코박터 + 복부/갑상선 초음파 정밀 패키지",
      description: "AI 인공지능 ENAD 시스템과 CO2 무통 내시경으로 위암과 대장암, 대장 용종을 조기 발견하고 당일 용종 절제술이 가능한 인기 골드 프로그램입니다.",
      estimatedTime: "약 2시간 30분 소요",
      includedCategoryCounts: {
        blood: "종합 정밀 혈액 검사",
        endoscopy: "위+대장 수면/AI ENAD 포함",
        ultrasound: "복부 + 갑상선"
      },
      baseItems: [
        "위내시경 (수면 마취비 포함)",
        "AI ENAD 대장내시경 (수면/무통 CO2 내시경 & 당일 용종 절제술 연계)",
        "헬리코박터균 쾌속 검사 (CLO test)",
        "상복부 정밀 초음파",
        "갑상선 정밀 초음파",
        "종합 정밀 혈액 검사 & 주요 암표지자",
        "동맥경화도 파동 검사 및 골밀도 검사"
      ],
      defaultSelectableIds: ["carotid_ultrasound", "delayed_igg_test"]
    },
    {
      id: "w_premium",
      name: "W프리미엄 검진",
      category: "종합 검진",
      badge: "인기 프리미엄",
      recommendedFor: "40~60대 성인 및 암/심뇌혈관 주요 위험 요소를 전반적으로 검진하고 싶은 분",
      originalPrice: 850000,
      price: 600000,
      summary: "위/대장 수면 내시경(AI ENAD 적용) + 헬리코박터 + 복부/갑상선 초음파 + 종합 정밀 혈액",
      description: "소화기 원스톱 수면 내시경과 함께 복부, 갑상선 정밀 초음파, 주요 암표지자 정밀 채혈이 결합된 대표 종합검진입니다.",
      estimatedTime: "약 3시간 소요",
      includedCategoryCounts: {
        blood: "종합 정밀 혈액 검사",
        endoscopy: "위+대장 수면/AI ENAD 원스톱",
        ultrasound: "복부 + 갑상선 정밀"
      },
      baseItems: [
        "위내시경(수면) & AI ENAD 대장내시경(수면/CO2)",
        "헬리코박터균 정밀 검사",
        "상복부 초음파 & 갑상선 초음파",
        "종합 정밀 혈액 검사 & 전신 암표지자",
        "동맥경화도, 심전도 12채널, DEXA 골밀도 검사",
        "검진 후 1:1 대면 전문의 심층 상담"
      ],
      defaultSelectableIds: ["carotid_ultrasound", "delayed_igg_test"]
    },
    {
      id: "seoul_vip",
      name: "서울 VIP검진",
      category: "VIP 프리미엄",
      badge: "최고급 VIP",
      recommendedFor: "장정결제 없는 당일 대장내시경 및 AI ENAD, 뇌혈관 경동맥 초음파를 원하시는 분",
      originalPrice: 1380000,
      price: 980000,
      summary: "위/대장 수면 + 장정결제 없는 당일 AI 대장내시경 + 헬리코박터 + 복부/갑상선/경동맥 초음파",
      description: "힘든 약 복용 없이 진행하는 당일 AI 대장내시경 원스톱 케어와 경동맥 초음파가 포함된 서울W내과 서울점 1호점 시그니처 검진입니다.",
      estimatedTime: "약 3시간 30분 소요",
      includedCategoryCounts: {
        blood: "전신 정밀 혈액 검사",
        endoscopy: "위+대장 수면+당일 AI 대장",
        ultrasound: "복부+갑상선+경동맥"
      },
      baseItems: [
        "장정결제(약) 복용 없이 진행하는 당일 대장내시경",
        "위내시경(수면) & AI ENAD 무통 CO2 대장내시경(수면)",
        "당일 대장 용종 절제술 원스톱 시행 연계",
        "헬리코박터균 정밀 쾌속 검사",
        "상복부 초음파 & 갑상선 초음파",
        "경동맥 정밀 초음파 (경동맥 혈관 벽 두께 & 동맥경화 진단)",
        "전신 정밀 혈액 검사 & 종합 암표지자",
        "대한민국 100대 명의 정성웅 대표원장 1:1 결과 상담 및 맞춤 수액"
      ],
      defaultSelectableIds: ["carotid_ultrasound", "nk_cell_immunity"]
    },
    {
      id: "seoul_plus",
      name: "W 시그니처 커스텀 검진",
      category: "기능의학 특화",
      badge: "항노화/기능의학",
      recommendedFor: "항노화, 유기산, 지연성 알레르기, NKcell 면역, 알츠하이머, 활성산소 정밀 검진",
      originalPrice: "상담 안내",
      price: "맞춤 상담 후 결정",
      summary: "복부/갑상선/경동맥 초음파 + 6대 항노화/기능의학 정밀 검사 1:1 커스텀 패키지",
      description: "일반 내과 검진을 넘어 인체 세포 나이, 면역 파워, 지연성 음식 알레르기, 뇌 알츠하이머 및 유기산 대사를 정밀 분석하는 최고급 기능의학 맞춤 검진입니다.",
      estimatedTime: "맞춤 상담 및 검사 설계",
      includedCategoryCounts: {
        blood: "기능의학 6대 특화",
        endoscopy: "선택 포함 가능",
        ultrasound: "복부+갑상선+경동맥"
      },
      baseItems: [
        "상복부 초음파 & 갑상선 초음파 & 경동맥 초음파(동맥경화)",
        "[기능의학 1] 항노화 정밀 검사 (세포 노화 및 생체 나이)",
        "[기능의학 2] 유기산 대사 균형 검사 (체내 대사 찌꺼기 분석)",
        "[기능의학 3] 지연성 음식 알레르기 IgG 검사 (만성 염증 원인)",
        "[기능의학 4] NKcell 면역세포 활성도 검사 (체내 암 공격력)",
        "[기능의학 5] 알츠하이머 뇌 혈액 정밀 검사 (치매 조기 위험도)",
        "[기능의학 6] 활성산소 & 항산화 수치 검사 (d-ROMs/BAP)",
        "1:1 맞춤 영양 수액 및 기능의학 전문의 특별 처방"
      ],
      defaultSelectableIds: ["nk_cell_immunity", "ros_antioxidant_test"]
    }
  ],

  // 2. 선택/추가 검진 항목 (복부 초음파 9만원 포함 개정)
  selectableItems: [
    {
      id: "sedation_stomach",
      category: "내시경",
      name: "위내시경 수면 관리료",
      price: 60000,
      summary: "비수면 위내시경을 편안하고 안전한 수면 상태로 전환 (60,000원)",
      tooltipId: "sedation_care"
    },
    {
      id: "colon_endoscopy",
      category: "내시경",
      name: "대장 수면/CO2 내시경 (수면비 포함)",
      price: 130000,
      summary: "무통 CO2 대장내시경 및 당일 용종 즉시 절제 연계 (130,000원)",
      tooltipId: "colon_endoscopy_info"
    },
    {
      id: "abdo_ultrasound",
      category: "초음파",
      name: "복부 정밀 초음파",
      price: 90000,
      summary: "간, 담낭, 췌장, 비장, 신장 등 상복부 장기 질환 및 용종 정밀 진단 (90,000원)",
      tooltipId: "abdo_info"
    },
    {
      id: "carotid_ultrasound",
      category: "초음파",
      name: "경동맥 정밀 초음파",
      price: 60000,
      summary: "뇌로 가는 혈관 벽 두께 및 혈전/플라크 진단 (60,000원)",
      tooltipId: "carotid_info"
    },
    {
      id: "thyroid_ultrasound",
      category: "초음파",
      name: "갑상선 정밀 초음파",
      price: 60000,
      summary: "갑상선 결절, 결절의 암 위험성 및 갑상선염 정밀 진단 (60,000원)",
      tooltipId: "thyroid_info"
    },
    {
      id: "organic_acid_test",
      category: "기능의학 Plus",
      name: "유기산 대사 균형 검사",
      price: 700000,
      summary: "체내 대사 찌꺼기 및 미토콘드리아 에너지 생성 분석 (700,000원)",
      tooltipId: "nk_cell_info"
    },
    {
      id: "delayed_igg_test",
      category: "기능의학 Plus",
      name: "지연성 IgG 음식 알레르기 검사",
      price: 220000,
      summary: "만성 피로 및 잦은 장트러블 원인이 되는 90종 음식 항원 분석 (220,000원)",
      tooltipId: "nk_cell_info"
    },
    {
      id: "anti_aging_test",
      category: "기능의학 Plus",
      name: "항노화 정밀 검사",
      price: 150000,
      summary: "세포 노화도 및 생체 연령 정밀 분석",
      tooltipId: "nk_cell_info"
    },
    {
      id: "nk_cell_immunity",
      category: "기능의학 Plus",
      name: "NKcell 면역세포 활성도 검사",
      price: 100000,
      summary: "체내 암세포 공격 면역세포(NK세포)의 실제 활성 상태 측정",
      tooltipId: "nk_cell_info"
    },
    {
      id: "alzheimer_test",
      category: "기능의학 Plus",
      name: "알츠하이머 뇌 혈액 정밀 검사",
      price: 120000,
      summary: "알츠하이머 치매 원인 단백질(올리고머 아밀로이드 베타) 조기 진단",
      tooltipId: "carotid_info"
    },
    {
      id: "ros_antioxidant_test",
      category: "기능의학 Plus",
      name: "활성산소 & 항산화 수치 검사",
      price: 80000,
      summary: "체내 유해 산소 스트레스 및 항산화 방어력 수치 측정",
      tooltipId: "nk_cell_info"
    }
  ],

  // 3. 수액제 치료센터 공식 영양 수액 & 스킨부스터 연계 수액 패키지 (공식 브로셔 100% 반영)
  ivFluids: [
    // --- [서울W내과 수액제 치료센터 공식 9대 영양 수액 (슬라이드 브로셔 8.5만원 정밀 반영)] ---
    {
      id: "iv_garlic_official",
      category: "피로회복 수액",
      name: "서울W내과의 마늘주사 (동방신기주사 / 푸르설티아민)",
      price: 85000,
      summary: "면역력 증가, 피로회복, 근육통/신경통 해소, 권태감 완화, 노화방지, 숙취해소 및 산화방지 (85,000원)"
    },
    {
      id: "iv_cinderella_official",
      category: "항노화·디톡스",
      name: "서울W내과의 12배 고함량 슈퍼 신데렐라주사 (알파리포산)",
      price: 85000,
      summary: "안티에이징, 미백효과, 피부탄력, 내장지방/체지방 감소, 당뇨병성 신경통 완화 및 디톡스 (85,000원)"
    },
    {
      id: "iv_white_official",
      category: "미백·항산화",
      name: "서울W내과의 백옥주사 (비온세주사 / 글루타치온)",
      price: 85000,
      summary: "간기능 개선, 독성물질 해독, 강력한 항산화(비타민C/E/코엔자임Q10), 멜라닌 억제 미백 (85,000원)"
    },
    {
      id: "iv_licorice_official",
      category: "간기능·해독",
      name: "서울W내과의 감초주사 (글리시리진/시스테인/글리신)",
      price: 85000,
      summary: "항바이러스 간염, 피로회복, 독소 해독, 항알레르기, 간세포 손상 억제 및 피부탄력 (85,000원)"
    },
    {
      id: "iv_vitaminc_official",
      category: "면역·미백",
      name: "서울W내과의 고농도 비타민C 주사",
      price: 85000,
      summary: "피로회복, 항산화 작용, 기미/주근깨 미백, 항암작용, 상처치료, 면역 강화 및 알레르기 억제 (85,000원)"
    },
    {
      id: "iv_placenta_official",
      category: "항노화·활력",
      name: "서울W내과의 태반주사 (아미노산 30종/성장인자)",
      price: 85000,
      summary: "만성 간질환 개선, 항노화, 만성통증/만성피로 완화, 피부미용, 성기능 개선 및 탈모 예방 (85,000원)"
    },
    {
      id: "iv_myers_official",
      category: "고농도 영양",
      name: "서울W내과의 마이어스 칵테일 주사",
      price: 85000,
      summary: "존 마이어스 의사 개발 검증 치료법, 고농도 비타민&미네랄 정맥 공급, 중증 피로 즉각 해소 (85,000원)"
    },
    {
      id: "iv_brain_official",
      category: "뇌혈류·기억력",
      name: "서울W내과의 뇌혈액순환 활성화 주사 (수험생&노인/치매 예방)",
      price: 85000,
      summary: "뇌혈액순환장애, 어지럼증, 이명, 두통, 기억력 감퇴 완화 및 뇌영양 공급 (85,000원)"
    },
    {
      id: "iv_selenium_official",
      category: "항암·항산화",
      name: "서울W내과의 셀레늄 주사 (강력 항산화 미네랄)",
      price: 85000,
      summary: "활성산소 세포 보호, 면역력 강화, 중금속 해독, 항바이러스, 성기능 개선 및 항암 효과 (85,000원)"
    },

    // --- [스킨부스터 미용 수액 (네이버 블로그 연계)] ---
    {
      id: "iv_collagen_buildup",
      category: "스킨부스터 미용",
      name: "W-코어 매트릭스 & 더마 픽서 수액 (리투오 콜라겐 빌드업)",
      price: 90000,
      summary: "리투오/스킨부스터 시술 후 느슨해진 피부 뿌리부터 콜라겐 교차결합 촉매 및 타이트닝 유도"
    },
    {
      id: "iv_glow_shield",
      category: "스킨부스터 미용",
      name: "W-글로우 실드 & 타임 락 수액 (리투오 카밍 화이트 & 진정)",
      price: 80000,
      summary: "시술 직후 붉은기 즉각 진정, 고가 시술 성분 체내 유지기간 연장(Time Lock) 및 멜라닌 억제"
    },
    {
      id: "iv_cell_revital",
      category: "스킨부스터 미용",
      name: "W-셀 리바이탈 성장 수액 (리투오 에너지 부스터)",
      price: 100000,
      summary: "성장인자(GF) 신호와 세포 대사를 촉진하여 노화 세포를 깨우고 피부 본연 자생력 가속화"
    },
    {
      id: "iv_rejuran_force",
      category: "스킨부스터 미용",
      name: "W-셀룰러 포스 수액 (리쥬란 DNA 앰플리파이어)",
      price: 110000,
      summary: "리쥬란 PN 성분이 성공적인 DNA 재합성을 이루도록 필수 조효소와 세포 에너지를 폭발 공급"
    }
  ],

  // 서울W내과 서울점 FAQ
  faqs: [
    {
      question: "서울W내과 수액제 치료센터의 영양 수액 주사는 어떤 효능이 있나요?",
      answer: "서울W내과 수액제 치료센터는 마늘주사, 신데렐라주사, 백옥주사, 감초주사, 비타민C, 태반주사, 마이어스 칵테일, 뇌혈액순환 활성화주사, 셀레늄주사 등 환자의 체력과 증상에 최적화된 맞춤형 영양 수액 치료를 8.5만원에 제공합니다."
    },
    {
      question: "스킨부스터(리쥬란/리투오) 후 미용 수액을 같이 맞아야 하는 이유는 무엇인가요?",
      answer: "스킨부스터 시술은 피부 겉면에 유효 성분을 주입하지만, 피부 속 세포가 유효 성분을 받아들이고 콜라겐을 교차 결합하려면 '생화학적 체내 환경'이 세팅되어야 합니다. 서울W내과 W-Core 미용 수액은 시술 후 붉은기 즉각 진정, 콜라겐 유도 촉매, DNA 재합성 조효소를 정맥 공급하여 시술 효과를 200% 극대화합니다."
    },
    {
      question: "AI 대장내시경 ENAD 기술은 무엇인가요?",
      answer: "ENAD는 수만 건의 내시경 빅데이터를 학습한 AI 인공지능 용종 판독 시스템입니다. 세부 전문의 의료진이 내시경을 진행하는 동안 AI가 실시간으로 화면을 동시 스캐닝하여 미세한 조기 용종이나 육안으로 놓치기 쉬운 작은 평평한 용종까지 99% 이상의 정밀함으로 즉시 감지하여 절제합니다."
    },
    {
      question: "장정결제(대장약)를 마시지 않는 당일 대장내시경은 어떻게 진행되나요?",
      answer: "수면 위내시경 검사를 먼저 진행하면서 소장 입구에 대장 정결액을 직접 투여합니다. 따라서 힘들게 대장약 2L~1L를 마실 필요 없이 병원에서 편안히 준비 후 당일 대장내시경을 받으실 수 있습니다."
    },
    {
      question: "대장내시경 후 복통이나 배가 부어오르는 느낌(복부 팽만감)이 심한가요?",
      answer: "서울W내과의원 서울점은 일반 공기 대신 체내에 150배 빠르게 자연 흡수 배출되는 의료용 CO2 가스를 주입하여 내시경을 진행하므로, 검사 후 복통이나 팽만감이 거의 없이 깔끔합니다."
    }
  ],

  // 서울W내과 서울점 공식 의료진 (정성웅 대표원장)
  medicalTeam: [
    {
      name: "정성웅 대표원장",
      title: "대표원장 / 내과 전문의",
      image: "./assets/doctor.jpg",
      specialty: "시사매거진 대한민국 100대 명의 선정 / 서울W내과 7개 지점 대표원장 / AI ENAD 대장내시경 & 수액제 치료센터",
      career: [
        "시사매거진 선정 '대한민국 100대 명의'",
        "서울W내과의원 7개 네트워크 대표원장 (1호점 서울점)",
        "소화기 내시경 세부전문의",
        "W-Core 수액제 치료센터 전담 진료",
        "AI 대장내시경 ENAD 시스템 전격 도입",
        "대한소화기내시경학회 정회원 & 평생회원"
      ]
    }
  ],

  equipment: [
    {
      name: "서울W내과 수액제 치료센터 전용 라운지",
      category: "수액제 치료센터",
      description: "쾌적하고 안락한 리클라이너 체어와 전용 정맥 주사 인퓨전 케어 시스템을 갖춘 서울W내과 수액 전용 힐링 라운지",
      features: ["1:1 프라이빗 수액 리클라이너", "정밀 주입 인퓨전 펌프", "수액 전문 전담 간호 케어"]
    },
    {
      name: "AI 대장내시경 ENAD 실시간 판독 시스템",
      category: "인공지능 AI 내시경",
      description: "수만 건의 빅데이터 기반 AI 인공지능이 내시경 영상에서 미세 용종과 병변을 실시간 감지하여 조기암 발견율을 99% 이상으로 높이는 최첨단 AI 장비",
      features: ["실시간 AI 미세용종 감지", "조기암 판독 정밀도 99%", "원스톱 용종 절제 연계"]
    },
    {
      name: "올림푸스 EVIS X1 최상급 내시경",
      category: "내시경 시스템",
      description: "미세 혈관과 위/대장 점막의 미세한 색조 변화를 TXI/NBI 첨단 광학 기술로 조명하여 1mm 미만 조기암까지 찾아내는 최고 사양 내시경",
      features: ["NBI 파장 관찰 모드", "TXI 구조 강조 기술", "EDOF 초점 심도 확장"]
    },
    {
      name: "GE Healthcare LOGIQ S8 고해상도 초음파",
      category: "초음파 진단기",
      description: "복부, 경동맥, 갑상선 장기의 미세 조직 투과율이 뛰어난 대학병원급 고성능 초음파 진단 장비",
      features: ["탄성 초음파(Elastography)", "혈류 컬러 도플러 정밀", "고해상도 다층 탐촉자"]
    }
  ],
  ageGroupCheckups: [
    {
      ageLabel: "20대",
      focusKeyword: "건강 기초 설정기",
      standard: { title: "W 클래식 검진", description: "기본적인 신체 상태 확인", price: 160000, items: ["W정밀혈액검진", "흉부 엑스레이", "심전도 검사"] },
      antiAging: { title: "항노화 기초 검진", description: "세포 노화도 및 대사 검사", price: 350000, items: ["기본 정밀 검진", "항산화 능력 검사", "호르몬 기초 검사"] }
    },
    {
      ageLabel: "30대",
      focusKeyword: "건강 유지 및 징후 발견기",
      standard: { title: "W 스탠다드 검진", description: "스트레스 및 피로도 중점 확인", price: 300000, items: ["W정밀혈액검진", "상복부 초음파", "갑상선 초음파"] },
      antiAging: { title: "대사 증후군 항노화 검진", description: "만성 피로 및 면역력 검사", price: 550000, items: ["W 스탠다드 검진", "자율신경 균형 검사", "NK 세포 활성도 검사"] }
    },
    {
      ageLabel: "40대",
      focusKeyword: "정밀 암 진단 및 관리기",
      standard: { title: "W 프리미엄 검진", description: "주요 위/대장 및 암 표지자 집중 검사", price: 450000, items: ["W정밀혈액검진", "위내시경", "대장내시경", "종양표지자 검사"] },
      antiAging: { title: "세포 재생 항노화 검진", description: "혈관 노화 및 장기 기능 심층 분석", price: 800000, items: ["W 프리미엄 검진", "경동맥 초음파", "텔로미어 검사"] }
    },
    {
      ageLabel: "50대",
      focusKeyword: "만성 질환 및 암 예방 집중기",
      standard: { title: "W 노블레스 검진", description: "전신 주요 장기 종합 정밀 검사", price: 600000, items: ["W정밀혈액검진", "위/대장내시경", "심장 뇌혈관 정밀 검사"] },
      antiAging: { title: "심혈관 뇌신경 항노화 검진", description: "뇌혈관 질환 및 심혈관 심층 검사", price: 1000000, items: ["W 노블레스 검진", "동맥경화도 검사", "뇌기능 활성도 검사"] }
    },
    {
      ageLabel: "60대",
      focusKeyword: "노화 방지 및 장기 기능 보존기",
      standard: { title: "W 시그니처 1 검진", description: "노인성 질환 및 암 동시 검진", price: 980000, items: ["전신 정밀 혈액검진", "위/대장내시경", "전신 초음파", "골밀도 검사"] },
      antiAging: { title: "치매 및 인지기능 항노화 검진", description: "뇌신경망 보호 및 전신 항노화", price: 1500000, items: ["W 시그니처 1 검진", "인지기능 평가", "중금속 미네랄 검사"] }
    },
    {
      ageLabel: "70대",
      focusKeyword: "노쇠 방지 및 면역 강화기",
      standard: { title: "W 시그니처 2 검진", description: "퇴행성 질환 정밀 추적 검사", price: 980000, items: ["전신 정밀 혈액검진", "심장/뇌혈관 초음파", "전립선/여성 정밀 검사"] },
      antiAging: { title: "전신 면역 항노화 검진", description: "면역력 복원 및 항염증 검사", price: 1300000, items: ["W 시그니처 2 검진", "활성산소 검사", "면역 세포 정밀 검사"] }
    },
    {
      ageLabel: "80대",
      focusKeyword: "통증 관리 및 활력 유지기",
      standard: { title: "W 실버 활력 검진", description: "필수 기능 점검 및 통증 원인 분석", price: 600000, items: ["기초 혈액/소변 검사", "영양 상태 평가", "근골격계 평가"] },
      antiAging: { title: "항노화 영양 대사 검진", description: "영양소 흡수 및 대사 개선 검사", price: 900000, items: ["W 실버 활력 검진", "아미노산 균형 검사", "유기산 대사 검사"] }
    }
  ],
  preparationGuide: {
    tabs: [
      {
        id: "stomach",
        title: "위내시경 전 준비",
        steps: [
          { time: "검사 3일 전", text: "씨가 있는 과일이나 소화가 어려운 잡곡밥, 해조류의 섭취를 피해주십시오." },
          { time: "검사 전날 저녁", text: "저녁 식사는 오후 7시 이전에 흰죽으로 가볍게 드십시오." },
          { time: "검사 전날 밤", text: "밤 9시 이후부터는 물을 포함하여 완전 금식하셔야 합니다." },
          { time: "검사 당일", text: "혈압약은 이른 아침 소량의 물과 함께 복용하시고, 당뇨약은 절대 복용하지 마십시오." }
        ]
      },
      {
        id: "colon",
        title: "대장내시경 전 준비",
        steps: [
          { time: "검사 3일 전", text: "수박, 참외 등 씨 있는 과일과 미역, 김 등 해조류, 잡곡, 견과류 섭취를 엄격히 금합니다." },
          { time: "검사 전날", text: "아침과 점심은 흰죽이나 미음만 드시고, 저녁부터는 지정된 시간에 장 정결제를 복용하십시오." },
          { time: "검사 전날 밤", text: "처방받은 장 정결제와 물을 지시된 용량과 시간에 맞추어 전부 복용하여 장을 완전히 비우십시오." },
          { time: "검사 당일", text: "검사 3시간 전까지 추가 물 섭취를 완료하시고, 이후에는 완전 금식해주십시오." }
        ]
      },
      {
        id: "blood",
        title: "혈액/초음파 검진 전 준비",
        steps: [
          { time: "검사 전날 저녁", text: "기름진 음식이나 과식, 음주를 피해주십시오." },
          { time: "검사 전날 밤", text: "밤 10시 이후부터는 물, 껌, 사탕 등을 포함하여 금식해주십시오." },
          { time: "검사 당일", text: "아침 식사를 거르시고, 복용 중인 심장약, 혈압약은 소량의 물로 복용하셔도 됩니다." },
          { time: "검사 당일 (초음파)", text: "하복부(골반) 초음파 검사가 있는 경우, 방광이 채워져 있어야 하므로 소변을 참고 내원해주십시오." }
        ]
      }
    ]
  },
  glossary: {
    "sedation_care": {
      title: "수면(진정) 내시경",
      description: "환자의 불안감과 고통을 최소화하기 위해 진정제를 투여하여 수면 상태에서 진행하는 내시경 검사입니다."
    },
    "colon_endoscopy_info": {
      title: "대장내시경 검사",
      description: "항문을 통해 내시경을 삽입하여 대장 내부와 소장 말단 부위까지 관찰하는 검사로 대장암 조기 진단에 필수적입니다."
    },
    "abdo_info": {
      title: "복부 초음파",
      description: "초음파를 이용하여 간, 담낭, 췌장, 비장, 신장 등 상복부 장기의 구조적 이상 유무를 확인하는 비침습적 검사입니다."
    },
    "carotid_info": {
      title: "경동맥 초음파",
      description: "목에 있는 경동맥의 혈관 벽 두께와 혈류를 관찰하여 동맥경화 정도를 파악하고 심뇌혈관 질환 위험을 예측하는 검사입니다."
    },
    "thyroid_info": {
      title: "갑상선 초음파",
      description: "갑상선의 결절, 낭종, 암 등을 영상으로 확인하는 가장 기본적이고 정확한 검사 방법입니다."
    },
    "nk_cell_info": {
      title: "NK 세포 활성도 검사",
      description: "혈액 내 자연살해세포(NK세포)의 활성도를 측정하여 우리 몸의 선천적 면역력과 암 저항력을 평가하는 검사입니다."
    }
  }
};
