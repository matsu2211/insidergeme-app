import React, { createContext, useReducer, ReactNode, Dispatch } from 'react';
import { Player, GamePhase, GameResult, HistoryItem } from '../types';

// --- 状態の型定義 ---
export interface GameState {
  playerNames: string[]; // Home画面で設定するプレイヤー名
  audienceNames: string[]; // 質問のみ参加するオーディエンス名
  players: Player[]; // 役割割り当て後のプレイヤー
  insiderCount: number;
  topic: string;
  genre: string;
  phase: GamePhase;
  history: HistoryItem[];
  gameResult: GameResult;
  timer: number;
  timerDurationMinutes: number; // New: タイマーの初期設定値（分）
  isTimerRunning: boolean;
  questionPlayerIndex: number;
}

// --- アクションの型定義 ---
export type GameAction =
  | { type: 'ADD_PLAYER_NAME'; payload: string }
  | { type: 'REMOVE_PLAYER_NAME'; payload: string }
  | { type: 'ADD_AUDIENCE_NAME'; payload: string }
  | { type: 'REMOVE_AUDIENCE_NAME'; payload: string }
  | { type: 'SET_INSIDER_COUNT'; payload: number }
  | { type: 'SETUP_GAME' }
  | { type: 'CHANGE_PHASE'; payload: GamePhase }
  | { type: 'SET_TOPIC'; payload: string }
  | { type: 'CHANGE_TOPIC_RANDOMLY' }
  | { type: 'SET_RESULT'; payload: GameResult }
  | { type: 'ADD_HISTORY'; payload: HistoryItem }
  | { type: 'START_TIMER' }
  | { type: 'STOP_TIMER' }
  | { type: 'TICK_TIMER' }
  | { type: 'SET_TIMER_DURATION'; payload: number } // New: タイマーの分単位の長さを設定
  | { type: 'RESET_GAME' }
  | { type: 'GO_TO_HOME' };

// --- コンテキストの型定義 ---
export interface GameContextType {
  state: GameState;
  dispatch: Dispatch<GameAction>;
}

// --- 初期状態 ---
const initialState: GameState = {
  playerNames: [],
  audienceNames: [],
  players: [],
  insiderCount: 1,
  topic: '',
  genre: '',
  phase: 'Home',
  history: [],
  gameResult: null,
  timer: 300, // 5 minutes
  timerDurationMinutes: 5, // New: 初期タイマー設定を5分に
  isTimerRunning: false,
  questionPlayerIndex: 0,
};

// --- お題リスト ---
const topics = [
  { word: 'マンガ', genre: '本' }, { word: '小説', genre: '本' }, { word: '辞書', genre: '本' }, { word: '手帳', genre: '文房具' }, { word: '雑誌', genre: '本' },
  { word: '頭', genre: '体' }, { word: '首', genre: '体' }, { word: '肩', genre: '体' }, { word: '体', genre: '体' }, { word: '手', genre: '体' }, { word: '足', genre: '体' },
  { word: '壁', genre: '建物' }, { word: '柱', genre: '建物' }, { word: '床', genre: '建物' }, { word: '天井', genre: '建物' }, { word: '屋根', genre: '建物' }, { word: '屋上', genre: '建物' },
  { word: '木', genre: '自然' }, { word: '火', genre: '自然' }, { word: '土', genre: '自然' }, { word: '金', genre: '物質' }, { word: '水', genre: '自然' }, { word: '空気', genre: '自然' },
  { word: 'ギター', genre: '楽器' }, { word: 'ピアノ', genre: '楽器' }, { word: 'ドラム', genre: '楽器' }, { word: '笛', genre: '楽器' }, { word: 'バイオリン', genre: '楽器' }, { word: 'トランペット', genre: '楽器' },
  { word: '寝室', genre: '部屋' }, { word: '台所', genre: '部屋' }, { word: '食卓', genre: '家具' }, { word: 'トイレ', genre: '部屋' }, { word: '風呂', genre: '部屋' }, { word: '庭', genre: '場所' },
  { word: '動物園', genre: '施設' }, { word: '遊園地', genre: '施設' }, { word: 'ピクニック', genre: 'イベント' }, { word: '山登り', genre: 'イベント' }, { word: '海水浴', genre: 'イベント' }, { word: 'カラオケ', genre: '施設' },
  { word: '火力発電所', genre: '施設' }, { word: '乾電池', genre: '道具' }, { word: '風車', genre: '設備' }, { word: '太陽電池', genre: '設備' }, { word: '暖炉', genre: '設備' }, { word: '蒸気機関', genre: '機械' },
  { word: '自動車', genre: '乗り物' }, { word: '自転車', genre: '乗り物' }, { word: '三輪車', genre: '乗り物' }, { word: 'オートバイ', genre: '乗り物' }, { word: '電車', genre: '乗り物' }, { word: '飛行機', genre: '乗り物' },
  { word: '歩道', genre: '場所' }, { word: 'つり橋', genre: '場所' }, { word: 'トンネル', genre: '場所' }, { word: 'ガードレール', genre: '場所' }, { word: '横断歩道', genre: '場所' }, { word: '信号機', genre: '場所' },
  { word: '太陽', genre: '天体' }, { word: '地球', genre: '天体' }, { word: '月', genre: '天体' }, { word: '宇宙飛行士', genre: '職業' }, { word: '天文学者', genre: '職業' }, { word: 'スペースシャトル', genre: '乗り物' },
  { word: 'アパート', genre: '建物' }, { word: 'デパート', genre: '施設' }, { word: 'ファストフード', genre: '場所' }, { word: 'コンビニ', genre: '施設' }, { word: 'カフェ', genre: '施設' }, { word: 'レストラン', genre: '施設' },
  { word: 'テニス', genre: 'スポーツ' }, { word: '野球', genre: 'スポーツ' }, { word: 'サッカー', genre: 'スポーツ' }, { word: '卓球', genre: 'スポーツ' }, { word: 'ゴルフ', genre: 'スポーツ' }, { word: 'レスリング', genre: 'スポーツ' },
  { word: '帽子', genre: '衣類' }, { word: 'メガネ', genre: '衣類' }, { word: 'Tシャツ', genre: '衣類' }, { word: 'パンツ', genre: '衣類' }, { word: 'くつした', genre: '衣類' }, { word: 'くつ', genre: '衣類' },
  { word: 'ガラパゴス諸島', genre: '場所' }, { word: '南極', genre: '場所' }, { word: 'ハワイ', genre: '場所' }, { word: 'ニュージーランド', genre: '国' }, { word: 'エベレスト', genre: '場所' }, { word: 'ムー大陸', genre: '場所' },
  { word: '消防車', genre: '乗り物' }, { word: 'パトカー', genre: '乗り物' }, { word: 'ブルドーザー', genre: '乗り物' }, { word: 'クレーン車', genre: '乗り物' }, { word: 'レッカー車', genre: '乗り物' }, { word: 'トラクター', genre: '乗り物' },
  { word: '交通標識', genre: '場所' }, { word: '電信柱', genre: '場所' }, { word: '鉄塔', genre: '場所' }, { word: 'ブロック塀', genre: '場所' }, { word: '看板', genre: '場所' }, { word: '高速道路', genre: '場所' },
  { word: '親子', genre: '関係' }, { word: '兄弟', genre: '関係' }, { word: '姉妹', genre: '関係' }, { word: '双子', genre: '関係' }, { word: '夫婦', genre: '関係' }, { word: '同級生', genre: '関係' },
  { word: '塩', genre: '調味料' }, { word: 'コショウ', genre: '調味料' }, { word: 'トウガラシ', genre: '調味料' }, { word: 'しょうゆ', genre: '調味料' }, { word: 'バジル', genre: '調味料' }, { word: '砂糖', genre: '調味料' },
  { word: '弁護士', genre: '職業' }, { word: '国会議員', genre: '職業' }, { word: '建築家', genre: '職業' }, { word: '看護師', genre: '職業' }, { word: '教師', genre: '職業' }, { word: 'パイロット', genre: '職業' },
  { word: 'コーヒー', genre: '飲み物' }, { word: 'マグカップ', genre: '道具' }, { word: 'ビール', genre: '飲み物' }, { word: 'ワイン', genre: '飲み物' }, { word: 'ポップコーン', genre: '食べ物' }, { word: '紙コップ', genre: '道具' },
  { word: 'サイコロ', genre: '遊び' }, { word: 'チェス', genre: '遊び' }, { word: 'トランプ', genre: '遊び' }, { word: 'ボードゲーム', genre: '遊び' }, { word: 'パズル', genre: '遊び' }, { word: 'カジノ', genre: '遊び' },
  { word: '小麦', genre: '食べ物' }, { word: 'トウモロコシ', genre: '食べ物' }, { word: 'そら豆', genre: '食べ物' }, { word: 'ピーナッツ', genre: '食べ物' }, { word: '牛乳', genre: '飲み物' }, { word: '米', genre: '食べ物' },
  { word: 'せっけん', genre: '道具' }, { word: '洗剤', genre: '道具' }, { word: 'スポンジ', genre: '道具' }, { word: '歯ブラシ', genre: '道具' }, { word: 'タオル', genre: '道具' }, { word: '洗濯機', genre: '機械' },
  { word: 'スプーン', genre: '道具' }, { word: 'フォーク', genre: '道具' }, { word: 'ナイフ', genre: '道具' }, { word: 'はし', genre: '道具' }, { word: 'お皿', genre: '道具' }, { word: 'コップ', genre: '道具' },
  { word: 'カレンダー', genre: '道具' }, { word: '目覚まし時計', genre: '道具' }, { word: '砂時計', genre: '道具' }, { word: 'コンパス', genre: '道具' }, { word: '影', genre: '自然' }, { word: '季節', genre: '自然' },
  { word: '駐車場', genre: '場所' }, { word: 'テニスコート', genre: '施設' }, { word: '住宅地', genre: '場所' }, { word: '畑', genre: '場所' }, { word: 'チョコレート', genre: '食べ物' }, { word: '方眼紙', genre: '文房具' },
  { word: 'ボールペン', genre: '文房具' }, { word: 'ふで', genre: '文房具' }, { word: 'ノート', genre: '文房具' }, { word: '鉛筆', genre: '文房具' }, { word: '絵の具', genre: '文房具' }, { word: '定規', genre: '文房具' },
  { word: '誕生日', genre: 'イベント' }, { word: 'プレゼント', genre: 'イベント' }, { word: 'クリスマス', genre: 'イベント' }, { word: 'パーティ', genre: 'イベント' }, { word: '結婚式', genre: 'イベント' }, { word: 'お墓', genre: '場所' },
  { word: '山', genre: '自然' }, { word: '川', genre: '自然' }, { word: '森', genre: '自然' }, { word: '火山', genre: '自然' }, { word: '海', genre: '自然' }, { word: '池', genre: '自然' },
  { word: '丸太', genre: '物質' }, { word: 'ストロー', genre: '道具' }, { word: '試験管', genre: '道具' }, { word: '望遠鏡', genre: '道具' }, { word: 'つえ', genre: '道具' }, { word: 'かさ', genre: '道具' },
  { word: 'のこぎり', genre: '道具' }, { word: 'かなづち', genre: '道具' }, { word: 'はさみ', genre: '道具' }, { word: 'カッター', genre: '道具' }, { word: 'オノ', genre: '道具' }, { word: 'つるはし', genre: '道具' },
  { word: 'オリンピック', genre: '祭典' }, { word: 'ワールドカップ', genre: '祭典' }, { word: 'マラソン', genre: 'スポーツ' }, { word: '水泳', genre: 'スポーツ' }, { word: 'トライアスロン', genre: 'スポーツ' },
  { word: '電気', genre: '物質' }, { word: '磁石', genre: '物質' }, { word: '重力', genre: '自然' }, { word: 'かみなり', genre: '自然' }, { word: '原子力', genre: '物質' }, { word: '熱', genre: '自然' },
  { word: 'テント', genre: '道具' }, { word: 'ランプ', genre: '道具' }, { word: '寝袋', genre: '道具' }, { word: 'リュックサック', genre: '道具' }, { word: 'ロープ', genre: '道具' }, { word: 'キャンプ', genre: 'イベント' },
  { word: '幽霊', genre: '想像上' }, { word: 'ろうそく', genre: '道具' }, { word: 'ゾンビ', genre: '想像上' }, { word: 'ピラミッド', genre: '建物' }, { word: '吸血鬼', genre: '想像上' }, { word: '血', genre: '体' },
  { word: 'ダイナマイト', genre: '武器' }, { word: '拳銃', genre: '武器' }, { word: 'ブーメラン', genre: '遊び' }, { word: '弓矢', genre: '武器' }, { word: '日本刀', genre: '武器' }, { word: '戦車', genre: '武器' },
  { word: '天気予報', genre: 'メディア' }, { word: 'ニュース', genre: 'メディア' }, { word: 'アナウンサー', genre: '職業' }, { word: 'コマーシャル', genre: 'メディア' }, { word: '俳優', genre: '職業' }, { word: '芸人', genre: '職業' },
  { word: '国境', genre: '場所' }, { word: '会議', genre: 'イベント' }, { word: '地球温暖化', genre: '問題' }, { word: '歴史', genre: '学問' }, { word: '文化', genre: '社会' }, { word: '文明', genre: '社会' },
  { word: 'ざる', genre: '道具' }, { word: 'つぼ', genre: '道具' }, { word: 'バケツ', genre: '道具' }, { word: 'カゴ', genre: '道具' }, { word: 'どんぶり', genre: '道具' }, { word: 'ゴミ箱', genre: '道具' }
];

// --- Reducer ---
const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'ADD_PLAYER_NAME':
      if (state.playerNames.includes(action.payload) || action.payload.trim() === '') {
        return state;
      }
      return {
        ...state,
        playerNames: [...state.playerNames, action.payload.trim()],
      };
    case 'REMOVE_PLAYER_NAME':
      return {
        ...state,
        playerNames: state.playerNames.filter(name => name !== action.payload),
      };
    case 'ADD_AUDIENCE_NAME':
      if (
        action.payload.trim() === '' ||
        state.playerNames.includes(action.payload.trim()) ||
        state.audienceNames.includes(action.payload.trim())
      ) {
        return state;
      }
      return {
        ...state,
        audienceNames: [...state.audienceNames, action.payload.trim()],
      };
    case 'REMOVE_AUDIENCE_NAME':
      return {
        ...state,
        audienceNames: state.audienceNames.filter(name => name !== action.payload),
      };
    case 'SET_INSIDER_COUNT':
      return {
        ...state,
        insiderCount: action.payload,
      };
    case 'SETUP_GAME':
      // プレイヤーの役割を割り当てる
      const shuffledNames = [...state.playerNames].sort(() => Math.random() - 0.5);
      const insiderNames = shuffledNames.slice(0, state.insiderCount);
      
      const newPlayers: Player[] = state.playerNames.map(name => ({
        name,
        role: insiderNames.includes(name) ? 'insider' : 'citizen',
      }));

      const randomTopic = topics[Math.floor(Math.random() * topics.length)];

      return {
        ...state,
        players: newPlayers,
        topic: randomTopic.word,
        genre: randomTopic.genre,
        phase: 'RoleCheck',
        history: [],
        gameResult: null,
        timer: state.timerDurationMinutes * 60, // 変更: 設定された分単位のタイマー値を使用
        isTimerRunning: false,
      };
    case 'CHANGE_PHASE':
      // 質問フェーズに入るときにタイマーを自動スタート
      if (action.payload === 'QuestionPhase') {
        return { ...state, phase: action.payload, isTimerRunning: true };
      }
      return { ...state, phase: action.payload, isTimerRunning: false }; // 他のフェーズではタイマー停止
    case 'SET_TOPIC':
      return { ...state, topic: action.payload, genre: '' };
    case 'CHANGE_TOPIC_RANDOMLY':
      const newRandomTopic = topics[Math.floor(Math.random() * topics.length)];
      return {
        ...state,
        topic: newRandomTopic.word,
        genre: newRandomTopic.genre,
      };

    case 'ADD_HISTORY':
      return {
        ...state,
        history: [action.payload, ...state.history],
      };
    case 'START_TIMER':
      return { ...state, isTimerRunning: true };
    case 'STOP_TIMER':
      return { ...state, isTimerRunning: false };
    case 'TICK_TIMER':
      if (state.timer > 0) {
        return { ...state, timer: state.timer - 1 };
      }
      return { ...state, isTimerRunning: false }; // 0になったら停止
    case 'SET_TIMER_DURATION': // New: タイマーの分単位の長さを設定
      const newDurationMinutes = Math.max(1, action.payload); // 最低1分
      return {
        ...state,
        timerDurationMinutes: newDurationMinutes,
        timer: newDurationMinutes * 60,
        isTimerRunning: false, // タイマー設定変更時は一時停止
      };
    case 'SET_RESULT':
      return { ...state, gameResult: action.payload };
    case 'RESET_GAME':
      return { ...initialState, playerNames: [], players: [] }; // プレイヤー名もリセット
    case 'GO_TO_HOME':
      return {
        ...initialState,
        playerNames: state.playerNames,
        audienceNames: state.audienceNames,
      };
    default:
      return state;
  }
};

// --- Contextの作成 ---
export const GameContext = createContext<GameContextType>({
  state: initialState,
  dispatch: () => null,
});

// --- Providerコンポーネント ---
export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};
