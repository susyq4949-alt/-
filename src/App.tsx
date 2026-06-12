import { useState, useEffect } from 'react';
import { 
  Trophy, 
  Users, 
  Trash2, 
  RotateCcw, 
  CheckCircle,
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Calendar, 
  Settings, 
  HelpCircle,
  FileCheck,
  Flame,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Static interface definitions
interface Student {
  id: number;
  name: string;
  theme: 'red' | 'blue' | 'green';
}

const STUDENTS: Student[] = [
  // Row 1
  { id: 1, name: '강동휘', theme: 'red' },
  { id: 2, name: '강시형', theme: 'blue' },
  { id: 3, name: '강제하', theme: 'green' },
  { id: 4, name: '강주하', theme: 'red' },
  { id: 5, name: '권민승', theme: 'blue' },
  { id: 6, name: '김예준', theme: 'green' },
  // Row 2
  { id: 7, name: '김현준', theme: 'green' },
  { id: 8, name: '백우진', theme: 'blue' },
  { id: 9, name: '양지환', theme: 'green' },
  { id: 10, name: '우준규', theme: 'red' },
  { id: 11, name: '우준승', theme: 'blue' },
  { id: 12, name: '조현민', theme: 'green' },
  // Row 3
  { id: 41, name: '강리안', theme: 'red' },
  { id: 42, name: '공지원', theme: 'blue' },
  { id: 43, name: '김민서', theme: 'red' },
  { id: 16, name: '김서영', theme: 'blue' },
  { id: 17, name: '김하영', theme: 'red' },
  { id: 46, name: '박밀라나', theme: 'red' },
  // Row 4
  { id: 49, name: '이서후', theme: 'green' },
  { id: 48, name: '임아린', theme: 'red' },
  { id: 21, name: '전유진', theme: 'blue' },
  { id: 50, name: '정지윤', theme: 'green' },
  { id: 51, name: '진서윤', theme: 'red' },
  { id: 52, name: '신윤서', theme: 'blue' }
];

// High-fidelity country flag components to bypass system emoji render variance
const RepublicOfKoreaFlag = ({ className = "w-11 h-7.5" }: { className?: string }) => (
  <svg viewBox="0 0 300 200" className={`${className} rounded-lg shadow-sm border-2 border-neutral-200 inline-block align-middle shrink-0`}>
    <rect width="300" height="200" fill="#FFFFFF" />
    <g transform="translate(150, 100) rotate(-33.7)">
      <path d="M 0 0 m -50 0 a 50 50 0 1 0 100 0 a 50 50 0 1 0 -100 0" fill="#CD2E3A" />
      <path d="M 0 0 m 50 0 a 50 50 0 0 0 -100 0 l 50 0" fill="#0047A0" />
      <circle cx="-25" cy="0" r="25" fill="#0047A0" />
      <circle cx="25" cy="0" r="25" fill="#CD2E3A" />
    </g>
    {/* Trigrams */}
    <g transform="translate(150, 100) rotate(-33.7) translate(-100, 0)">
      <rect x="-8" y="-20" width="4" height="40" fill="#000000" />
      <rect x="0" y="-20" width="4" height="40" fill="#000000" />
      <rect x="8" y="-20" width="4" height="40" fill="#000000" />
    </g>
    <g transform="translate(150, 100) rotate(-33.7) translate(100, 0)">
      <rect x="-8" y="-20" width="4" height="18" fill="#000000" /><rect x="-8" y="2" width="4" height="18" fill="#000000" />
      <rect x="0" y="-20" width="4" height="18" fill="#000000" /><rect x="0" y="2" width="4" height="18" fill="#000000" />
      <rect x="8" y="-20" width="4" height="18" fill="#000000" /><rect x="8" y="2" width="4" height="18" fill="#000000" />
    </g>
    <g transform="translate(150, 100) rotate(33.7) translate(100, 0)">
      <rect x="-8" y="-20" width="4" height="18" fill="#000000" /><rect x="-8" y="2" width="4" height="18" fill="#000000" />
      <rect x="0" y="-20" width="4" height="40" fill="#000000" />
      <rect x="8" y="-20" width="4" height="18" fill="#000000" /><rect x="8" y="2" width="4" height="18" fill="#000000" />
    </g>
    <g transform="translate(150, 100) rotate(33.7) translate(-100, 0)">
      <rect x="-8" y="-20" width="4" height="40" fill="#000000" />
      <rect x="0" y="-20" width="4" height="18" fill="#000000" /><rect x="0" y="2" width="4" height="18" fill="#000000" />
      <rect x="8" y="-20" width="4" height="40" fill="#000000" />
    </g>
  </svg>
);

const CzechRepublicFlag = ({ className = "w-11 h-7.5" }: { className?: string }) => (
  <svg viewBox="0 0 300 200" className={`${className} rounded-lg shadow-sm border-2 border-neutral-200 inline-block align-middle shrink-0`}>
    <rect width="300" height="200" fill="#FFFFFF" />
    <rect y="100" width="300" height="100" fill="#D7141A" />
    <polygon points="0,0 150,100 0,200" fill="#11457E" />
  </svg>
);

const MexicoFlag = ({ className = "w-11 h-7.5" }: { className?: string }) => (
  <svg viewBox="0 0 300 200" className={`${className} rounded-lg shadow-sm border-2 border-neutral-200 inline-block align-middle shrink-0`}>
    <rect width="100" height="200" fill="#006847" />
    <rect x="100" width="100" height="200" fill="#FFFFFF" />
    <rect x="200" width="100" height="200" fill="#CE1126" />
    {/* Simplified gold eagle crest */}
    <ellipse cx="150" cy="100" rx="14" ry="10" fill="#c39b34" />
    <polygon points="144,98 156,98 150,110" fill="#5c4033" />
    <path d="M 142,104 Q 150,115 158,104" fill="none" stroke="#224d1a" strokeWidth="2" />
  </svg>
);

const SouthAfricaFlag = ({ className = "w-11 h-7.5" }: { className?: string }) => (
  <svg viewBox="0 0 300 200" className={`${className} rounded-lg shadow-sm border-2 border-neutral-200 inline-block align-middle shrink-0`}>
    <rect width="300" height="200" fill="#E21D3C" />
    <rect y="100" width="300" height="100" fill="#001489" />
    {/* Green horizontal-Y shape with white border */}
    <polygon points="0,-10 135,90 300,90 300,110 135,110 0,210" fill="#007749" stroke="#FFFFFF" strokeWidth="14" strokeLinejoin="miter" />
    {/* Re-draw green internal shape to cover boundaries */}
    <polygon points="0,5 125,95 300,95 300,105 125,105 0,195" fill="#007749" />
    {/* Black triangle with yellow border */}
    <polygon points="-10,12 110,100 -10,188" fill="#000000" stroke="#FFB81C" strokeWidth="10" />
    <polygon points="-5,22 92,100 -5,178" fill="#000000" />
  </svg>
);

const FootballJerseyKoreaSvg = ({ className = "w-18 h-18 md:w-24 md:h-24" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md transition-transform duration-300 hover:scale-110`}>
    <path d="M 20,30 L 35,20 L 45,26 L 50,22 L 55,26 L 65,20 L 80,30 L 73,45 L 68,43 L 68,85 L 32,85 L 32,43 L 27,45 Z" fill="#CD2E3A" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Black stripes collar & sleeve endings */}
    <path d="M 45,26 L 50,33 L 55,26" fill="none" stroke="#101010" strokeWidth="4.5" />
    <path d="M 20,30 L 23,34" stroke="#101010" strokeWidth="3.5" />
    <path d="M 80,30 L 77,34" stroke="#101010" strokeWidth="3.5" />
    <path d="M 32,85 L 68,85" stroke="#101010" strokeWidth="4.5" />
    {/* Minimal emblem */}
    <circle cx="40" cy="42" r="6" fill="#0047A0" />
    <circle cx="40" cy="42" r="3" fill="#FFFFFF" />
  </svg>
);

const FootballJerseyCzechSvg = ({ className = "w-18 h-18 md:w-24 md:h-24" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md transition-transform duration-300 hover:scale-110`}>
    <path d="M 20,30 L 35,20 L 45,26 L 50,22 L 55,26 L 65,20 L 80,30 L 73,45 L 68,43 L 68,85 L 32,85 L 32,43 L 27,45 Z" fill="#FFFFFF" stroke="#11457E" strokeWidth="2.5" />
    {/* Blue sleeve patches */}
    <path d="M 20,30 L 35,20 L 30,38 Z" fill="#11457E" />
    <path d="M 80,30 L 65,20 L 70,38 Z" fill="#11457E" />
    {/* Red accents */}
    <path d="M 45,26 L 50,33 L 55,26" fill="none" stroke="#D7141A" strokeWidth="4.5" />
    <path d="M 32,85 L 68,85" stroke="#D7141A" strokeWidth="4.5" />
  </svg>
);

const FootballJerseyMexicoSvg = ({ className = "w-18 h-18 md:w-24 md:h-24" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md transition-transform duration-300 hover:scale-110`}>
    <path d="M 20,30 L 35,20 L 45,26 L 50,22 L 55,26 L 65,20 L 80,30 L 73,45 L 68,43 L 68,85 L 32,85 L 32,43 L 27,45 Z" fill="#006847" stroke="#CE1126" strokeWidth="2.5" />
    <path d="M 45,26 L 50,33 L 55,26" fill="none" stroke="#FFFFFF" strokeWidth="4.5" />
    <path d="M 20,30 L 23,34" stroke="#FFFFFF" strokeWidth="3.5" />
    <path d="M 80,30 L 77,34" stroke="#FFFFFF" strokeWidth="3.5" />
    <path d="M 32,85 L 68,85" stroke="#FFFFFF" strokeWidth="4.5" />
    <circle cx="40" cy="42" r="5" fill="#CE1126" />
  </svg>
);

const FootballJerseySouthAfricaSvg = ({ className = "w-18 h-18 md:w-24 md:h-24" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md transition-transform duration-300 hover:scale-110`}>
    <path d="M 20,30 L 35,20 L 45,26 L 50,22 L 55,26 L 65,20 L 80,30 L 73,45 L 68,43 L 68,85 L 32,85 L 32,43 L 27,45 Z" fill="#007749" stroke="#FFB81C" strokeWidth="2.5" />
    <polygon points="20,30 35,20 30,38" fill="#E21D3C" />
    <polygon points="80,30 65,20 70,38" fill="#001489" />
    <path d="M 45,26 L 50,33 L 55,26" fill="none" stroke="#FFB81C" strokeWidth="4.5" />
    <path d="M 32,85 L 68,85" stroke="#000000" strokeWidth="4.5" />
  </svg>
);

const getFlagByCode = (code: string, className?: string) => {
  switch (code) {
    case 'CZE': return <CzechRepublicFlag className={className} />;
    case 'MEX': return <MexicoFlag className={className} />;
    case 'RSA': return <SouthAfricaFlag className={className} />;
    default: return null;
  }
};

const getJerseyByCode = (code: string, className?: string) => {
  switch (code) {
    case 'CZE': return <FootballJerseyCzechSvg className={className} />;
    case 'MEX': return <FootballJerseyMexicoSvg className={className} />;
    case 'RSA': return <FootballJerseySouthAfricaSvg className={className} />;
    default: return <FootballJerseyCzechSvg className={className} />;
  }
};

// Celebration Confetti particles component block
const ConfettiAnimation = ({ active }: { active: boolean }) => {
  if (!active) return null;
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {Array.from({ length: 60 }).map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 2.5 + Math.random() * 3.5;
        const size = 8 + Math.random() * 12;
        const colors = ['#f59e0b', '#3b82f6', '#ef4444', '#10b981', '#ec4899', '#facc15', '#a855f7'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        return (
          <div
            key={i}
            className="absolute rounded-sm"
            style={{
              left: `${left}%`,
              top: `-20px`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: randomColor,
              opacity: 0.85,
              transform: `rotate(${Math.random() * 360}deg)`,
              animation: `confettiFall ${duration}s linear ${delay}s infinite`
            }}
          />
        );
      })}
      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

interface Match {
  id: number;
  date: string;
  opponent: string;
  opponentEng: string;
  opponentCode: string;
  opponentFlag: 'cze' | 'mex' | 'rsa';
  stadium: string;
  status: string;
}

const MATCHES: Match[] = [
  {
    id: 1,
    date: '6월 12일(금) 11:00',
    opponent: '체코',
    opponentEng: 'Czech Republic',
    opponentCode: 'CZE',
    opponentFlag: 'cze',
    stadium: '과달라하라 스타디움 (멕시코)',
    status: '종료'
  },
  {
    id: 2,
    date: '6월 19일(금) 10:00',
    opponent: '멕시코',
    opponentEng: 'Mexico',
    opponentCode: 'MEX',
    opponentFlag: 'mex',
    stadium: '과달라하라 스타디움 (멕시코)',
    status: '예정 (2차전)'
  },
  {
    id: 3,
    date: '6월 25일(목) 10:00',
    opponent: '남아프리카공화국',
    opponentEng: 'South Africa',
    opponentCode: 'RSA',
    opponentFlag: 'rsa',
    stadium: '몬테레이 스타디움 (멕시코)',
    status: '예정 (3차전)'
  }
];

export default function App() {
  // Students list state (persistent & customizable)
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('world_cup_2026_students');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (_) {}
    }
    return STUDENTS;
  });

  // Active selected match ID state
  const [selectedMatchId, setSelectedMatchId] = useState<number>(() => {
    const saved = localStorage.getItem('world_cup_2026_selected_match');
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 3) {
        return parsed;
      }
    }
    return 1;
  });

  // Main predictions state map: Record<number, Record<number, { kor: number | ''; opp: number | '' }>>
  // key: matchId (1, 2, 3), inner key: studentId
  const [predictions, setPredictions] = useState<Record<number, Record<number, { kor: number | ''; opp: number | '' }>>>(() => {
    const saved = localStorage.getItem('world_cup_2026_preds_multi');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (_) {}
    }

    // Migration logic for old single-match predictions
    const oldSaved = localStorage.getItem('world_cup_2026_preds');
    let oldParsed: Record<number, { kor: number | ''; cze: number | '' }> | null = null;
    if (oldSaved) {
      try {
        oldParsed = JSON.parse(oldSaved);
      } catch (_) {}
    }

    const initial: Record<number, Record<number, { kor: number | ''; opp: number | '' }>> = {
      1: {},
      2: {},
      3: {}
    };

    const loadedStudents = (() => {
      const savedStudents = localStorage.getItem('world_cup_2026_students');
      if (savedStudents) {
        try {
          return JSON.parse(savedStudents) as Student[];
        } catch (_) {}
      }
      return STUDENTS;
    })();

    loadedStudents.forEach(student => {
      // Migrate old CZE predictions to Match 1 if available
      if (oldParsed && oldParsed[student.id]) {
        initial[1][student.id] = {
          kor: oldParsed[student.id].kor,
          opp: oldParsed[student.id].cze
        };
      } else {
        initial[1][student.id] = { kor: '', opp: '' };
      }

      initial[2][student.id] = { kor: '', opp: '' };
      initial[3][student.id] = { kor: '', opp: '' };
    });

    return initial;
  });

  // State for true game actual scores per match ID
  const [actualScores, setActualScores] = useState<Record<number, { kor: number | ''; opp: number | '' }>>(() => {
    const saved = localStorage.getItem('world_cup_2026_actual_scores');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (_) {}
    }

    // Migration/fallback check
    const oldSaved = localStorage.getItem('world_cup_2026_actual');
    let korInit: number | '' = 2; // Match 1 default actual score is 2-1 win
    let oppInit: number | '' = 1;
    if (oldSaved) {
      try {
        const parsed = JSON.parse(oldSaved);
        if (parsed && parsed.kor !== undefined && parsed.cze !== undefined) {
          korInit = parsed.kor;
          oppInit = parsed.cze;
        }
      } catch (_) {}
    }

    return {
      1: { kor: korInit, opp: oppInit },
      2: { kor: '', opp: '' },
      3: { kor: '', opp: '' }
    };
  });

  // State to track if grading evaluations should show per match
  const [isGradedMap, setIsGradedMap] = useState<Record<number, boolean>>(() => {
    const saved = localStorage.getItem('world_cup_2026_graded_map');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (_) {}
    }

    const oldSavedGraded = localStorage.getItem('world_cup_2026_graded');
    const match1Graded = oldSavedGraded === 'true' || oldSavedGraded === null;
    return {
      1: match1Graded,
      2: false,
      3: false
    };
  });

  // Active admin tab in the Teacher Panel
  const [adminTab, setAdminTab] = useState<'grading' | 'students'>('grading');

  // Confetti triggering window
  const [triggerConfetti, setTriggerConfetti] = useState(false);

  // Accordion toggle for Teacher Panel at bottom
  const [isTeacherPanelOpen, setIsTeacherPanelOpen] = useState(false);

  // Active highlighted correct students list per match ID
  const [correctStudentsMap, setCorrectStudentsMap] = useState<Record<number, number[]>>({
    1: [],
    2: [],
    3: []
  });

  // Custom dialog states to bypass iframe/sandbox browser popup blocking
  const [confirmModal, setConfirmModal] = useState<{
    message: string;
    onConfirm: () => void;
    title?: string;
  } | null>(null);

  const [alertModal, setAlertModal] = useState<{
    message: string;
    title?: string;
  } | null>(null);

  // Persistent synchronizations
  useEffect(() => {
    localStorage.setItem('world_cup_2026_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('world_cup_2026_selected_match', String(selectedMatchId));
  }, [selectedMatchId]);

  useEffect(() => {
    localStorage.setItem('world_cup_2026_preds_multi', JSON.stringify(predictions));
  }, [predictions]);

  useEffect(() => {
    localStorage.setItem('world_cup_2026_actual_scores', JSON.stringify(actualScores));
  }, [actualScores]);

  useEffect(() => {
    localStorage.setItem('world_cup_2026_graded_map', JSON.stringify(isGradedMap));
  }, [isGradedMap]);

  // Handle calculations when Actual score updates, isGraded toggles or students change for all matches
  useEffect(() => {
    const nextCorrectMap: Record<number, number[]> = { 1: [], 2: [], 3: [] };
    [1, 2, 3].forEach(matchId => {
      const isGraded = isGradedMap[matchId];
      const actual = actualScores[matchId];
      if (isGraded && actual && actual.kor !== '' && actual.opp !== '') {
        const correctList: number[] = [];
        students.forEach(student => {
          const pred = predictions[matchId]?.[student.id];
          if (
            pred &&
            pred.kor !== '' &&
            pred.opp !== '' &&
            Number(pred.kor) === Number(actual.kor) &&
            Number(pred.opp) === Number(actual.opp)
          ) {
            correctList.push(student.id);
          }
        });
        nextCorrectMap[matchId] = correctList;
      }
    });
    setCorrectStudentsMap(nextCorrectMap);
  }, [isGradedMap, actualScores, predictions, students]);

  // Handle student info modifying (admin mode)
  const handleUpdateStudent = (index: number, updatedField: Partial<Student>) => {
    setStudents(prev => {
      const next = [...prev];
      const oldStudent = next[index];
      const newStudent = { ...oldStudent, ...updatedField };
      next[index] = newStudent;

      // Safe update: if ID changed, relocate predictions under the new ID for all matches
      if (updatedField.id !== undefined && updatedField.id !== oldStudent.id) {
        setPredictions(preds => {
          const nextPreds = { ...preds };
          [1, 2, 3].forEach(matchId => {
            if (nextPreds[matchId] && nextPreds[matchId][oldStudent.id] !== undefined) {
              nextPreds[matchId] = { ...nextPreds[matchId] };
              nextPreds[matchId][updatedField.id!] = nextPreds[matchId][oldStudent.id];
              delete nextPreds[matchId][oldStudent.id];
            }
          });
          return nextPreds;
        });
      }

      return next;
    });
  };

  // Handle input update for single student card for the currently selected match
  const handleScoreChange = (
    studentId: number, 
    country: 'kor' | 'opp', 
    val: string
  ) => {
    // Basic sanitizing: strip non-numeric keystrokes
    const cleanNum = val.replace(/[^0-9]/g, '');
    const numValue = cleanNum === '' ? '' : parseInt(cleanNum, 10);

    setPredictions(prev => {
      const matchPreds = prev[selectedMatchId] || {};
      const studentPred = matchPreds[studentId] || { kor: '', opp: '' };
      return {
        ...prev,
        [selectedMatchId]: {
          ...matchPreds,
          [studentId]: {
            ...studentPred,
            [country]: numValue
          }
        }
      };
    });
  };

  // Evaluate final matches and celebrate
  const handleCheckResults = () => {
    const actual = actualScores[selectedMatchId] || { kor: '', opp: '' };
    if (actual.kor === '' || actual.opp === '') {
      setAlertModal({
        title: '실제 점수 입력 필요',
        message: '채점하려면 먼저 실제 경기 결과 점수(대한민국 및 상대 팀)를 입력하셔야 합니다.'
      });
      setIsTeacherPanelOpen(true);
      return;
    }

    setIsGradedMap(prev => ({
      ...prev,
      [selectedMatchId]: true
    }));

    // Calculate match candidates
    const matches: number[] = [];
    students.forEach(s => {
      const pred = predictions[selectedMatchId]?.[s.id];
      if (
        pred &&
        pred.kor !== '' &&
        pred.opp !== '' &&
        Number(pred.kor) === Number(actual.kor) &&
        Number(pred.opp) === Number(actual.opp)
      ) {
        matches.push(s.id);
      }
    });

    if (matches.length > 0) {
      setTriggerConfetti(true);
      setTimeout(() => setTriggerConfetti(false), 6000);
    }
  };

  // Pre-populate with high density, exciting demo distribution for currently selected match
  const fillDemoData = () => {
    const scorePresets = [
      { kor: 2, opp: 1 },
      { kor: 1, opp: 0 },
      { kor: 2, opp: 2 },
      { kor: 1, opp: 2 },
      { kor: 3, opp: 1 },
      { kor: 3, opp: 2 },
      { kor: 2, opp: 0 },
      { kor: 0, opp: 1 }
    ];

    setPredictions(prev => {
      const currentMatchPreds = { ...(prev[selectedMatchId] || {}) };
      students.forEach(student => {
        const chosen = scorePresets[Math.floor(Math.random() * scorePresets.length)];
        currentMatchPreds[student.id] = { kor: chosen.kor, opp: chosen.opp };
      });
      return {
        ...prev,
        [selectedMatchId]: currentMatchPreds
      };
    });

    setIsGradedMap(prev => ({
      ...prev,
      [selectedMatchId]: false // Reset graded state to let teacher hit check button
    }));
  };

  // Reset current match states safely
  const handleResetPredictions = () => {
    const curMatch = MATCHES.find(m => m.id === selectedMatchId);
    setConfirmModal({
      title: '예측 점수 전체 리셋',
      message: `[${curMatch?.opponent || '상대'}전] 모든 학생들의 승부예측 점수가 0:0으로 리셋되며 실제 경기 결과 점수도 함께 초기화됩니다.\n(※ 설정하신 학생 번호, 이름 및 테마 색상 명단은 안전하게 유지됩니다)\n\n진행하시겠습니까?`,
      onConfirm: () => {
        setPredictions(prev => {
          const resetMatch: Record<number, { kor: number | ''; opp: number | '' }> = {};
          students.forEach(student => {
            resetMatch[student.id] = { kor: 0, opp: 0 };
          });
          return {
            ...prev,
            [selectedMatchId]: resetMatch
          };
        });

        setIsGradedMap(prev => ({
          ...prev,
          [selectedMatchId]: false
        }));

        setActualScores(prev => ({
          ...prev,
          [selectedMatchId]: { kor: '', opp: '' }
        }));
      }
    });
  };

  const currentMatch = MATCHES.find(m => m.id === selectedMatchId) || MATCHES[0];
  const actualScore = actualScores[selectedMatchId] || { kor: '', opp: '' };
  const isGraded = isGradedMap[selectedMatchId] || false;
  const correctStudents = correctStudentsMap[selectedMatchId] || [];

  return (
    <div 
      id="main-classroom-wrapper"
      className="min-h-screen w-full relative bg-cover bg-center py-6 px-4 md:px-8 font-sans transition-colors duration-500 overflow-x-hidden"
      style={{
        // Majestic Sports Arena deep green grass pitch turf gradient at night
        background: 'radial-gradient(circle at 50% 30%, #113c23 0%, #05160d 100%)',
      }}
    >
      {/* Visual background layers simulating premium arena floodlights casting down */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/15 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

      {/* Confetti container overlays */}
      <ConfettiAnimation active={triggerConfetti} />

      {/* Top Banner decoration */}
      <div className="max-w-7xl mx-auto mb-4 text-center text-xs md:text-sm text-emerald-350/80 font-mono tracking-widest hidden md:block select-none animate-pulse">
        ⚡ 6-2 CLASSROOM SPECIAL EDITION • 2026 FIFA WORLD CUP ANALYSIS BOARD ⚡
      </div>

      <main className="relative max-w-7xl mx-auto">
        
        {/* Main Scoreboard Structure with Carbon Titanium Framing */}
        <div 
          id="classroom-whiteboard" 
          className="relative border-[10px] md:border-[16px] border-[#1e293b] rounded-[1.5rem] md:rounded-[2.5rem] bg-white whiteboard-shadow p-4 md:p-8 transition-all duration-300"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 75%, #f1f5f9 100%)'
          }}
        >
          {/* Subtle grid pattern to look like a precise coaching pitch layout */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2563eb_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

          {/* Real-time Multi-game Match Selector Tabs */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 relative z-10 select-none">
            {MATCHES.map((match) => {
              const isActive = selectedMatchId === match.id;
              const actual = actualScores[match.id];
              const mGraded = isGradedMap[match.id];
              const scoreText = (mGraded && actual && actual.kor !== '' && actual.opp !== '') 
                ? `결과: ${actual.kor} - ${actual.opp} (적중 🎉 ${correctStudentsMap[match.id]?.length || 0}명)`
                : match.status;

              return (
                <button
                  key={match.id}
                  onClick={() => setSelectedMatchId(match.id)}
                  className={`
                    p-4 rounded-2xl border-3 text-left transition-all duration-200 cursor-pointer relative overflow-hidden flex flex-col justify-between shadow-md hover:scale-[1.02] active:scale-[0.98]
                    ${isActive 
                      ? 'bg-gradient-to-br from-amber-200 to-yellow-100 border-amber-400 text-amber-950 ring-4 ring-amber-300/60' 
                      : mGraded
                        ? 'bg-emerald-50 hover:bg-emerald-100/70 border-emerald-300 text-emerald-900'
                        : 'bg-white hover:bg-amber-50/40 border-neutral-300 text-neutral-800'
                    }
                  `}
                >
                  {/* Match round indicator flag */}
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className={`text-xs font-display px-3 py-1 rounded-full ${
                      match.id === 1 ? 'bg-red-500 text-white' : match.id === 2 ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white'
                    }`}>
                      ✨ {match.id === 1 ? '1차전 (체코)' : match.id === 2 ? '2차전 (멕시코)' : '3차전 (남아공)'}
                    </span>
                    <span className="text-xs font-bold text-neutral-600">
                      📅 {match.date}
                    </span>
                  </div>

                  {/* Versus title */}
                  <div className="flex items-center gap-1.5 mt-3 font-display text-sm md:text-base whitespace-nowrap overflow-hidden w-full">
                    <span className="text-red-600 font-black shrink-0">대한민국 🇰🇷</span>
                    <span className="text-neutral-400 font-bold text-[10px] bg-neutral-100 px-1 py-0.5 rounded shrink-0">VS</span>
                    <span className="text-sky-600 font-black shrink-0 truncate max-w-[120px] sm:max-w-none">
                      {match.opponent} {match.id === 1 ? '🇨🇿' : match.id === 2 ? '🇲🇽' : '🇿🇦'}
                    </span>
                  </div>

                  {/* Stadium name and status feedback */}
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-dashed border-neutral-300 w-full">
                    <span className="text-[11px] text-neutral-600 font-medium block truncate max-w-[150px]">
                      📍 {match.stadium}
                    </span>
                    <span className={`text-xs font-black shrink-0 ${
                      isActive ? 'text-amber-700 font-extrabold' : mGraded ? 'text-emerald-700 font-bold' : 'text-neutral-500'
                    }`}>
                      {scoreText}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Majestic Match Banner at top */}
          <div 
            id="matchup-banner"
            className="w-full text-white rounded-3xl p-5 md:p-8 mb-8 relative overflow-hidden border-4 border-slate-800 shadow-lg animate-fade-in"
            style={{
              backgroundImage: 'linear-gradient(135deg, #091e14 0%, #112d1b 40%, #1e3a5f 100%)'
            }}
          >
            {/* Visual sports stadium stars and soccer icon decoration in sky */}
            <div className="absolute top-4 left-6 text-yellow-350 opacity-40 animate-pulse text-base select-none">⭐️</div>
            <div className="absolute top-10 right-12 text-blue-300 opacity-40 animate-bounce text-lg select-none">⚽️</div>
            <div className="absolute bottom-4 left-1/4 text-white opacity-20 text-xl select-none">⚽️</div>
            <div className="absolute top-4 right-1/3 text-emerald-400 opacity-30 text-xl select-none">✨</div>
            <div className="absolute bottom-4 right-1/4 text-yellow-400 opacity-40 text-base select-none">⭐️</div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 relative z-10">
              {/* Left Logo / Republic of Korea Jersey */}
              <div className="flex items-center gap-4">
                <FootballJerseyKoreaSvg className="w-16 h-16 md:w-24 md:h-24 shrink-0" />
                <div className="text-left hidden lg:block">
                  <span className="text-[10px] text-rose-300 font-bold block tracking-widest font-mono">REPUBLIC OF KOREA</span>
                  <span className="text-xl font-black text-white font-display whitespace-nowrap">대한민국 🇰🇷</span>
                </div>
              </div>

              {/* Central Title Core */}
              <div className="text-center flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-yellow-400 text-neutral-950 rounded-full text-[10px] md:text-xs font-sans font-black shadow-md mb-3 border border-yellow-200 select-none">
                  🏆 2026 FIFA WORLD CUP CLASSROOM CHAMPIONS 🏆
                </div>
                
                {/* Dynamic Korea vs Opponent Text (Strictly 1 line guaranteed) */}
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-tight text-yellow-300 drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)] flex items-center justify-center gap-2 overflow-hidden w-full select-none">
                  <span className="text-white whitespace-nowrap truncate max-w-[125px] sm:max-w-[200px] inline-block">대한민국</span>
                  <span className="text-[10px] sm:text-xs text-emerald-950 font-display font-black px-2 py-0.5 sm:px-3 sm:py-0.5 bg-yellow-300 rounded-full shadow-inner transform rotate-3 shrink-0">VS</span>
                  <span className="text-yellow-100 whitespace-nowrap truncate max-w-[125px] sm:max-w-[200px] inline-block">{currentMatch.opponent}</span>
                </h1>

                {/* Sub-match flags display */}
                <div className="flex items-center justify-center gap-3 mt-3 text-xs md:text-sm text-neutral-200 font-sans font-bold">
                  <span className="flex items-center gap-1.5 bg-black/25 px-2.5 py-1 rounded-full"><RepublicOfKoreaFlag className="w-9 h-6" /> 우리팀</span>
                  <span className="text-yellow-400 font-bold">•</span>
                  <span className="flex items-center gap-1.5 bg-black/25 px-2.5 py-1 rounded-full">{getFlagByCode(currentMatch.opponentCode, "w-9 h-6")} {currentMatch.opponentEng.toUpperCase()}</span>
                </div>
              </div>

              {/* Right Logo / Dynamic opponent Jersey */}
              <div className="flex items-center gap-4">
                <div className="text-right hidden lg:block">
                  <span className="text-[10px] text-yellow-300 font-bold block tracking-widest font-mono">{currentMatch.opponentEng.toUpperCase()}</span>
                  <span className="text-xl font-black text-white font-display whitespace-nowrap">{currentMatch.opponent} {currentMatch.opponentCode === 'CZE' ? '🇨🇿' : currentMatch.opponentCode === 'MEX' ? '🇲🇽' : '🇿🇦'}</span>
                </div>
                {getJerseyByCode(currentMatch.opponentCode, "w-16 h-16 md:w-24 md:h-24 shrink-0")}
              </div>
            </div>
          </div>

          {/* Main Whiteboard Title Row */}
          <div className="flex flex-col lg:flex-row items-center justify-between border-b border-dashed border-neutral-350 pb-6 mb-8 gap-4 select-none">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-4xl font-display font-black tracking-tight text-neutral-950 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <span className="text-red-600">6학년 2반</span>
                <span className="text-neutral-900">월드컵 예측 분석판 ⚽</span>
                <span className="text-xs px-2.5 py-0.5 bg-neutral-100 text-neutral-700 rounded-lg font-mono font-bold align-middle shrink-0 border border-neutral-200">TOTAL: {students.length} MEMBERS</span>
              </h2>
              <div className="mt-2.5 flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs md:text-sm text-neutral-700 font-sans">
                <span className="flex items-center gap-1.5 bg-rose-50 text-rose-800 px-3 py-1.5 rounded-xl border-2 border-rose-100 font-bold shadow-sm">
                  <Calendar className="w-4 h-4 text-rose-500" />
                  <span>경기 일정:</span> {currentMatch.date}
                </span>
                <span className="flex items-center gap-1.5 bg-sky-50 text-sky-800 px-3 py-1.5 rounded-xl border-2 border-sky-100 font-bold shadow-sm">
                  <span>🏟️ 경기장:</span> {currentMatch.stadium}
                </span>
              </div>
            </div>

            {/* Live Board statistics summary */}
            <div className="flex items-center gap-3 bg-slate-50 p-3 md:p-4 rounded-2xl border border-neutral-200 shadow-sm shrink-0">
              <div className="text-center px-2 md:px-4">
                <div className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-wider text-neutral-500">📊 예측 완료</div>
                <div className="text-lg md:text-xl font-mono font-black text-neutral-800 mt-1">
                  {students.filter(s => predictions[selectedMatchId]?.[s.id]?.kor !== '' && predictions[selectedMatchId]?.[s.id]?.opp !== '').length} / {students.length}명
                </div>
              </div>
              <div className="w-px h-8 bg-neutral-200" />
              {isGraded && (
                <>
                  <div className="text-center px-2 md:px-4">
                    <div className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-wider text-emerald-600">🏆 예측 적중</div>
                    <div className="text-lg md:text-xl font-mono font-black text-emerald-700 flex items-center justify-center gap-1 mt-1">
                      <Trophy className="w-4 h-4 text-yellow-500 fill-yellow-400 inline" /> {correctStudents.length}명
                    </div>
                  </div>
                  <div className="w-px h-8 bg-neutral-200" />
                  <div className="text-center px-2 md:px-4">
                    <div className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-wider text-neutral-500">🎯 적중률</div>
                    <div className="text-lg md:text-xl font-mono font-black text-neutral-800 mt-1">
                      {students.length > 0 ? Math.round((correctStudents.length / students.length) * 100) : 0}%
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Grid Layout of 24 Student Prediction Cards (Playful and Cute!) */}
          <div 
            id="prediction-grid" 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-12"
          >
            {students.map((student) => {
              const info = predictions[selectedMatchId]?.[student.id] || { kor: '', opp: '' };
              const isCorrect = correctStudents.includes(student.id);

              // Setup precise container visual colors based on student card theme mapping specs
              let colorClasses = {
                border: 'border-yellow-400 hover:border-yellow-500',
                header: 'bg-gradient-to-r from-yellow-400 to-amber-300 text-yellow-950',
                inputFocus: 'focus:ring-yellow-300 focus:border-yellow-500',
                lightBg: 'bg-yellow-50/20',
                textAccent: 'text-amber-800'
              };

              if (student.theme === 'red') {
                colorClasses = {
                  border: 'border-rose-400 hover:border-rose-500',
                  header: 'bg-gradient-to-r from-red-400 to-rose-300 text-rose-950',
                  inputFocus: 'focus:ring-rose-200 focus:border-rose-500',
                  lightBg: 'bg-rose-50/20',
                  textAccent: 'text-rose-800'
                };
              } else if (student.theme === 'blue') {
                colorClasses = {
                  border: 'border-sky-400 hover:border-sky-500',
                  header: 'bg-gradient-to-r from-sky-400 to-blue-300 text-sky-950',
                  inputFocus: 'focus:ring-sky-200 focus:border-sky-500',
                  lightBg: 'bg-sky-50/20',
                  textAccent: 'text-sky-850'
                };
              } else if (student.theme === 'green') {
                colorClasses = {
                  border: 'border-emerald-400 hover:border-emerald-500',
                  header: 'bg-gradient-to-r from-emerald-400 to-teal-350 text-emerald-950',
                  inputFocus: 'focus:ring-emerald-200 focus:border-emerald-500',
                  lightBg: 'bg-emerald-50/20',
                  textAccent: 'text-emerald-850'
                };
              }

              return (
                <div
                  key={student.id}
                  id={`student-card-${student.id}`}
                  className={`
                    relative rounded-3xl overflow-hidden transition-all duration-300 bg-white border-3 flex flex-col shadow-md select-none
                    ${colorClasses.border}
                    ${isCorrect ? 'border-[5px] border-yellow-500 ring-6 ring-amber-400/70 shadow-[0_12px_30px_rgba(245,158,11,0.4)] scale-[1.05] z-10' : 'hover:-translate-y-1 hover:shadow-xl'}
                  `}
                >
                  
                  {/* Glowing overlay filter for successful prediction card hits */}
                  {isCorrect && (
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-amber-300/10 animate-pulse pointer-events-none" />
                  )}

                  {/* High Quality Winner Banner Tag */}
                  {isGraded && isCorrect && (
                    <div className="absolute top-[-4px] right-[-4px] bg-gradient-to-r from-yellow-500 to-amber-500 text-yellow-950 font-display font-black text-xs py-1 px-4 rounded-bl-2xl shadow-md rotate-3 flex items-center gap-1 z-20 animate-bounce">
                      <span>맞춤! ⭐</span>
                    </div>
                  )}

                  {/* Card Header Section */}
                  <div className={`px-4 py-3 ${colorClasses.header} flex items-center justify-between shadow-sm`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xs font-display font-bold bg-white/40 px-2.5 py-0.5 rounded-full inline-block shrink-0 shadow-sm text-neutral-800">
                        {student.id}번
                      </span>
                      <span className="font-display font-black text-lg md:text-xl tracking-wide truncate">
                        {student.name}
                      </span>
                    </div>
                    {isCorrect && (
                      <Sparkles className="w-5 h-5 text-yellow-500 shrink-0 fill-yellow-400 animate-spin" />
                    )}
                  </div>

                  {/* Card Score Entry Body */}
                  <div className={`p-4 flex-1 flex flex-col justify-center gap-3 ${colorClasses.lightBg}`}>
                    
                    {/* symmetric flag and inputs wrapper */}
                    <div className="flex items-center justify-between gap-2">
                      
                      {/* South Korea Predict */}
                      <div className="flex flex-col items-center flex-1 gap-1.5">
                        <div className="flex flex-col items-center gap-0.5 justify-center">
                          <RepublicOfKoreaFlag className="w-12 h-8" />
                          <span className="text-xs font-mono font-bold text-neutral-600">우리나라</span>
                        </div>
                        <input
                          type="text"
                          pattern="[0-9]*"
                          value={info.kor}
                          onChange={(e) => handleScoreChange(student.id, 'kor', e.target.value)}
                          placeholder="-"
                          disabled={isGraded}
                          className={`
                            w-full h-14 text-center font-display text-2xl font-black rounded-2xl border-3 border-neutral-300 bg-white shadow-sm transition-all
                            ${colorClasses.inputFocus}
                            ${isGraded ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed border-neutral-200' : 'hover:border-neutral-400'}
                          `}
                        />
                      </div>

                      {/* Colon separator */}
                      <div className="text-neutral-500 font-display font-black text-xl pb-1 shrink-0 self-end mb-4">
                        :
                      </div>

                      {/* Opponent Predict */}
                      <div className="flex flex-col items-center flex-1 gap-1.5">
                        <div className="flex flex-col items-center gap-0.5 justify-center">
                          {getFlagByCode(currentMatch.opponentCode, "w-12 h-8")}
                          <span className="text-xs font-mono font-bold text-neutral-600">{currentMatch.opponentCode}</span>
                        </div>
                        <input
                          type="text"
                          pattern="[0-9]*"
                          value={info.opp}
                          onChange={(e) => handleScoreChange(student.id, 'opp', e.target.value)}
                          placeholder="-"
                          disabled={isGraded}
                          className={`
                            w-full h-14 text-center font-display text-2xl font-black rounded-2xl border-3 border-neutral-300 bg-white shadow-sm transition-all
                            ${colorClasses.inputFocus}
                            ${isGraded ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed border-neutral-200' : 'hover:border-neutral-400'}
                          `}
                        />
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Magnetic Marker Tray / physical blackboard frame footer simulation */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[-20px] md:bottom-[-28px] bg-[#d6dadf] border-x-4 border-b-4 border-t border-neutral-400 px-8 py-2.5 flex items-center gap-8 rounded-b-2xl shadow-xl z-20 w-[92%] max-w-xl justify-center select-none pointer-events-none md:pointer-events-auto">
            {/* Eraser mock */}
            <div className="bg-neutral-800 border-2 border-neutral-600 text-xs font-display font-black text-neutral-200 px-4 py-1.5 rounded-lg shadow-inner text-center shrink-0">
              🧹 칠판 지우개
            </div>
            {/* Markers list matching the marker style in photograph */}
            <div className="flex items-center gap-5">
              <div className="w-16 h-5 bg-rose-600 rounded-full border-2 border-rose-400 relative flex items-center justify-end pr-1.5 shadow-md shrink-0">
                <span className="text-[9px] absolute left-2.5 text-rose-100 font-display font-black hidden md:inline">태극전사</span>
                <div className="w-4 h-3 bg-neutral-900 rounded-r-full"></div>
              </div>
              <div className="w-16 h-5 bg-[#2563eb] rounded-full border-2 border-blue-400 relative flex items-center justify-end pr-1.5 shadow-md shrink-0">
                <span className="text-[9px] absolute left-2.5 text-blue-100 font-display font-black hidden md:inline">{currentMatch.opponentCode}</span>
                <div className="w-4 h-3 bg-neutral-900 rounded-r-full"></div>
              </div>
              <div className="w-16 h-5 bg-emerald-600 rounded-full border-2 border-emerald-400 relative flex items-center justify-end pr-1.5 shadow-md shrink-0">
                <span className="text-[8px] absolute left-2.5 text-emerald-250 font-display font-black hidden md:inline">6-2반</span>
                <div className="w-4 h-3 bg-neutral-900 rounded-r-full"></div>
              </div>
              <div className="w-16 h-5 bg-neutral-900 rounded-full border-2 border-neutral-700 relative flex items-center justify-end pr-1.5 shadow-md shrink-0">
                <span className="text-[9px] absolute left-2.5 text-neutral-400 font-display font-black hidden md:inline">매직분필</span>
                <div className="w-4 h-3 bg-neutral-800 rounded-r-full"></div>
              </div>
            </div>
          </div>

        </div>

        {/* Outer Secondary Board Helpers */}
        <div className="flex flex-wrap justify-between items-center mt-10 gap-6 px-2">
          
          {/* Quick preset utilities for easily testing/playing with predictions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={fillDemoData}
              className="px-6 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-sm md:text-base font-display font-black rounded-2xl transition duration-200 flex items-center gap-2 shadow-lg active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-yellow-300 fill-yellow-200" />
              데모예측 자동입력 (랜덤 채우기)
            </button>
            
            <button
              onClick={handleResetPredictions}
              className="px-6 py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white text-sm md:text-base font-display font-black rounded-2xl transition duration-200 flex items-center gap-2 shadow-lg active:scale-95 cursor-pointer"
            >
              <Trash2 className="w-5 h-5" />
              예측 점수 전체 리셋
            </button>
          </div>

          <p className="text-sm text-neutral-600 font-display font-bold">
            💡 입력 데이터는 브라우저 컴퓨터에 자동으로 안전하게 기록됩니다!
          </p>
        </div>

        {/* Expandable Teacher / Parent Admin Accordion Panel */}
        <div className="mt-10 mb-16 bg-[#162744] rounded-[2rem] border-4 border-[#1e3a6a] shadow-2xl overflow-hidden">
          
          {/* Accordion header button */}
          <button 
            onClick={() => setIsTeacherPanelOpen(!isTeacherPanelOpen)}
            className="w-full px-8 py-5 flex items-center justify-between text-neutral-100 hover:bg-[#1e3458] transition duration-200 text-left outline-none cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <span className="p-3 bg-yellow-400 text-yellow-950 rounded-2xl shadow-md">
                <Settings className="w-6 h-6 animate-spin-slow" />
              </span>
              <div>
                <span className="text-xs font-display font-bold tracking-widest text-[#93c5fd] uppercase block">TEACHER PANEL</span>
                <span className="text-xl font-display font-black text-white flex items-center gap-2 flex-wrap">
                  👩‍🏫 선생님 전용 결과 채점 & 관리 게시판
                  <span className="text-xs font-bold text-yellow-300 bg-yellow-400/20 border border-yellow-400/30 px-3 py-1 rounded-full">
                    크게보기/접기
                  </span>
                </span>
              </div>
            </div>
            
            <span className="p-2.5 bg-[#1e3a6d] hover:bg-[#254988] transition duration-150 rounded-2xl text-yellow-300 shadow-inner">
              {isTeacherPanelOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </span>
          </button>

          {/* Card Body - Controlled via Accordion status height animation */}
          <AnimatePresence initial={false}>
            {isTeacherPanelOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="p-8 border-t-4 border-[#1e3a6a] bg-[#0c1628]/95 text-left w-full">
                  
                  {/* Administration Tabs */}
                  <div className="flex border-b-2 border-neutral-700 mb-8 overflow-x-auto scroller-hidden gap-2">
                    <button
                       type="button"
                       onClick={() => setAdminTab('grading')}
                       className={`px-5 py-3 text-sm md:text-base font-display font-black whitespace-nowrap rounded-t-2xl transition duration-150 cursor-pointer flex items-center gap-2 select-none ${
                        adminTab === 'grading'
                          ? 'bg-[#1e3258] text-yellow-300 border-t-4 border-yellow-400 border-x border-[#1e3a6a]'
                          : 'text-neutral-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      🏆 [{currentMatch.opponent}전] 실제 결과 채점하기
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('students')}
                      className={`px-5 py-3 text-sm md:text-base font-display font-black whitespace-nowrap rounded-t-2xl transition duration-150 cursor-pointer flex items-center gap-2 select-none ${
                        adminTab === 'students'
                          ? 'bg-[#1e3258] text-yellow-300 border-t-4 border-yellow-400 border-x border-[#1e3a6a]'
                          : 'text-neutral-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      ✏️ 학생 이름 & 번호 바꾸기
                    </button>
                  </div>

                  {adminTab === 'grading' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      
                      {/* Left Column: Result input fields */}
                      <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 p-5 rounded-2xl">
                        <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4 flex items-center gap-2 select-none">
                          <FileCheck className="w-4 h-4" /> 1. 실제 경기 결과 입력 ({currentMatch.opponentCode}전)
                        </h3>

                        <div className="flex items-center gap-4">
                          
                          {/* KOR actual score field */}
                          <div className="flex-1 bg-neutral-950 p-3 rounded-xl border border-neutral-800">
                            <label className="text-[10px] text-rose-400 font-bold block mb-1">대한민국 실제 점수</label>
                            <div className="flex items-center gap-2">
                              <RepublicOfKoreaFlag />
                              <input
                                type="text"
                                pattern="[0-9]*"
                                value={actualScore.kor}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/[^0-9]/g, '');
                                  setActualScores(prev => ({ 
                                    ...prev, 
                                    [selectedMatchId]: {
                                      ...prev[selectedMatchId],
                                      kor: val === '' ? '' : parseInt(val, 10)
                                    }
                                  }));
                                }}
                                placeholder="KOR"
                                className="w-full bg-transparent border-none text-white font-mono font-black text-2xl focus:outline-none focus:ring-0 text-center"
                              />
                            </div>
                          </div>

                          {/* Separator sign */}
                          <div className="text-2xl font-black text-neutral-500">:</div>

                          {/* Opponent actual score field */}
                          <div className="flex-1 bg-neutral-950 p-3 rounded-xl border border-neutral-800">
                            <label className="text-[10px] text-sky-400 font-bold block mb-1">{currentMatch.opponent} 실제 점수</label>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                pattern="[0-9]*"
                                value={actualScore.opp}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/[^0-9]/g, '');
                                  setActualScores(prev => ({ 
                                    ...prev, 
                                    [selectedMatchId]: {
                                      ...prev[selectedMatchId],
                                      opp: val === '' ? '' : parseInt(val, 10)
                                    }
                                  }));
                                }}
                                placeholder={currentMatch.opponentCode}
                                className="w-full bg-transparent border-none text-white font-mono font-black text-2xl focus:outline-none focus:ring-0 text-center"
                              />
                              {getFlagByCode(currentMatch.opponentCode)}
                            </div>
                          </div>

                        </div>

                        {/* Main Check Results Action Trigger */}
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={handleCheckResults}
                            className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-neutral-950 font-black text-sm rounded-xl transition duration-200 flex items-center justify-center gap-1 shadow-md hover:shadow-lg active:scale-95 cursor-pointer select-none"
                          >
                            <Trophy className="w-4 h-4 fill-neutral-950" />
                            결과 확인하기 (자동 채점 실행)
                          </button>
                          
                          {isGraded && (
                            <button
                              onClick={() => {
                                setIsGradedMap(prev => ({
                                  ...prev,
                                  [selectedMatchId]: false
                                }));
                              }}
                              className="px-4 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-bold rounded-xl transition duration-200 flex items-center gap-1 shadow-md active:scale-95 cursor-pointer select-none"
                              title="채점 초기화"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Right Column: Grading status & match display lists */}
                      <div className="lg:col-span-7 bg-neutral-900/50 border border-neutral-800 p-5 rounded-2xl self-stretch flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-neutral-300 uppercase tracking-wider mb-3 flex items-center gap-2 select-none">
                            <CheckCircle className="w-4 h-4 text-emerald-400" /> 2. 우리학급 채점 결과 및 적중 현황 [{currentMatch.opponent}전]
                          </h3>

                          {!isGraded ? (
                            <div className="text-neutral-500 text-xs py-6 text-center italic select-none">
                              &ldquo;[{currentMatch.opponent}전] 최종 경기 결과 점수를 왼쪽에 입력하고 <strong className="text-amber-400 font-normal">결과 확인하기</strong> 버튼을 누르면 적중한 학생들이 즉시 여기에 정렬됩니다.&rdquo;
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <div className="flex flex-wrap gap-2 items-center">
                                <span className="text-xs text-neutral-400 font-semibold select-none">적중한 실명 명단:</span>
                                {correctStudents.length === 0 ? (
                                  <span className="text-rose-400 font-bold text-xs bg-rose-400/10 px-2 py-0.5 rounded select-none">
                                    아쉽게도 일치한 예측이 한 명도 없습니다. 😢
                                  </span>
                                ) : (
                                  <div className="flex flex-wrap gap-1.5">
                                    {correctStudents.map((id) => {
                                      const st = students.find(x => x.id === id);
                                      return (
                                        <span key={id} className="text-xs font-extrabold bg-amber-400 text-neutral-900 px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1 select-none">
                                          <Award className="w-3 h-3 shrink-0" />
                                          {st?.name} ({id}번)
                                        </span>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>

                              <div className="p-3.5 bg-neutral-950/80 rounded-xl border border-neutral-800/80 text-xs text-neutral-305 space-y-1">
                                <p className="flex justify-between select-none">
                                  <span className="text-neutral-400">학급 총 인원수:</span>
                                  <span className="font-mono text-white font-bold">{students.length} 명</span>
                                </p>
                                <p className="flex justify-between select-none">
                                  <span className="text-neutral-400">스코어 완전 적중자:</span>
                                  <span className="font-mono text-amber-400 font-bold">{correctStudents.length} 명</span>
                                </p>
                                <p className="flex justify-between select-none">
                                  <span className="text-neutral-400">6-2반 월드컵 예측 타율:</span>
                                  <span className="font-mono text-emerald-400 font-bold">
                                    {students.length > 0 ? ((correctStudents.length / students.length) * 100).toFixed(1) : '0.0'}%
                                  </span>
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Educational Guide Memo */}
                        <p className="text-[10px] text-neutral-500 mt-4 leading-relaxed bg-neutral-950/30 p-2 rounded border border-neutral-800 select-none">
                          💡 <strong>선생님 가이드:</strong> 월드컵 승부예측으로 예측의 다양성과 확률 계산을 재미있게 지도하세요. 예측이 끝난 후, 아이들과 함께 경기 결과 확률에 대해 이야기를 나누어 보면 더욱 교육적입니다.
                        </p>
                      </div>

                    </div>
                  ) : (
                    <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                            <Users className="w-4 h-4" /> 학생 번호 및 이름 고유 설정
                          </h3>
                          <p className="text-xs text-neutral-400 mt-1">
                            메인 보드에 있는 학생들의 번호, 이름, 그리고 카드 테마 색상을 실시간으로 자유롭게 편집할 수 있습니다.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmModal({
                              title: '명단 초기화 확인',
                              message: '모든 학생 번호와 이름을 6-2반 기본 명단으로 복원하시겠습니까?',
                              onConfirm: () => {
                                setStudents(STUDENTS);
                              }
                            });
                          }}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 text-xs font-bold rounded-lg border border-neutral-700 transition duration-150 cursor-pointer flex items-center gap-1.5 self-end sm:self-auto shrink-0 select-none hover:text-white"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          기본 명단으로 복원
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                        {students.map((student, index) => (
                          <div 
                            key={index}
                            className="bg-neutral-950 p-3 rounded-xl border border-neutral-850 hover:border-neutral-700 transition duration-150 flex flex-col gap-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-mono">STUDENT #{index + 1}</span>
                              <div className="flex items-center gap-1.5">
                                <span className={`w-2.5 h-2.5 rounded-full ${
                                  student.theme === 'red' ? 'bg-red-500' : student.theme === 'blue' ? 'bg-blue-500' : 'bg-emerald-500'
                                }`} title={`${student.theme} 테마`} />
                              </div>
                            </div>

                            <div className="flex gap-2">
                              {/* ID Input */}
                              <div className="w-16 shrink-0">
                                <span className="text-[9px] text-neutral-400 block mb-0.5 font-bold">번호 (ID)</span>
                                <input
                                  type="number"
                                  min="1"
                                  value={student.id}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    if (!isNaN(val)) {
                                      handleUpdateStudent(index, { id: val });
                                    }
                                  }}
                                  className="w-full bg-neutral-900 border border-neutral-700 text-white rounded px-2 py-1 text-xs font-bold text-center focus:outline-none focus:border-amber-400 font-mono"
                                />
                              </div>

                              {/* Name Input */}
                              <div className="flex-1">
                                <span className="text-[9px] text-neutral-400 block mb-0.5 font-bold">이름 (Name)</span>
                                <input
                                  type="text"
                                  value={student.name}
                                  onChange={(e) => handleUpdateStudent(index, { name: e.target.value })}
                                  className="w-full bg-neutral-900 border border-neutral-700 text-white rounded px-2 py-1 text-xs font-bold focus:outline-none focus:border-amber-400"
                                />
                              </div>
                            </div>

                            {/* Theme Color Button Config */}
                            <div className="flex items-center justify-between gap-1 mt-1 pt-1.5 border-t border-neutral-900">
                              <span className="text-[9px] text-neutral-400 font-medium">배경 테마 색상</span>
                              <div className="flex gap-1.5">
                                {(['red', 'blue', 'green'] as const).map((color) => (
                                  <button
                                    key={color}
                                    type="button"
                                    onClick={() => handleUpdateStudent(index, { theme: color })}
                                    className={`w-4 h-4 rounded-full border transition duration-100 ${
                                      color === 'red' ? 'bg-red-500' : color === 'blue' ? 'bg-blue-500' : 'bg-emerald-500'
                                    } ${student.theme === color ? 'border-white scale-125 ring-1 ring-amber-400' : 'border-transparent opacity-50 hover:opacity-100'}`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>

      {/* Custom Confirm Modal Dialog */}
      <AnimatePresence>
        {confirmModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-md w-full p-6 shadow-2xl text-left"
            >
              <h3 className="text-base font-extrabold text-amber-400 mb-2 flex items-center gap-1.5">
                ⚠️ {confirmModal.title || '확인 필요'}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed whitespace-pre-line mb-6">
                {confirmModal.message}
              </p>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmModal(null)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-750 text-neutral-400 hover:text-neutral-200 text-xs font-bold rounded-xl border border-neutral-700 transition cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={() => {
                    confirmModal.onConfirm();
                    setConfirmModal(null);
                  }}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-black rounded-xl transition cursor-pointer"
                >
                  확인
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Custom Alert Modal Dialog */}
      <AnimatePresence>
        {alertModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-md w-full p-6 shadow-2xl text-left"
            >
              <h3 className="text-base font-extrabold text-rose-400 mb-2 flex items-center gap-1.5">
                📢 {alertModal.title || '알림'}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed whitespace-pre-line mb-6">
                {alertModal.message}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setAlertModal(null)}
                  className="px-5 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  확인
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Ambient school desk credit */}
      <footer className="text-center text-neutral-500 text-xs py-8 relative z-10 font-mono">
        &copy; 2026 Republic of Korea vs Czech Republic World Cup Prediction Class System • Grade 6 Class 2
      </footer>
    </div>
  );
}
