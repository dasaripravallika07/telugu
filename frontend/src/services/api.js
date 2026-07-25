import axios from 'axios';
import { 
  translateClient, 
  transliterateClient, 
  grammarCorrectClient, 
  generateCaptionClient,
  getDailyWordClient,
  TELUGU_QUOTES
} from './aiEngine';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 4000 // Quick fallback if backend not running
});

// Local History Storage Helper
const LOCAL_STORAGE_HISTORY_KEY = 'telugubridge_history_v1';

export const getLocalHistory = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveLocalHistoryItem = (feature_type, input_text, output_text) => {
  try {
    const history = getLocalHistory();
    const newItem = {
      id: Date.now() + Math.random().toString(36).substring(2, 5),
      feature_type,
      input_text,
      output_text: typeof output_text === 'string' ? output_text : JSON.stringify(output_text),
      created_at: new Date().toISOString()
    };
    const updated = [newItem, ...history].slice(0, 100);
    localStorage.setItem(LOCAL_STORAGE_HISTORY_KEY, JSON.stringify(updated));
    return newItem;
  } catch (e) {
    console.error("Local history save error:", e);
  }
};

export const clearLocalHistory = () => {
  localStorage.removeItem(LOCAL_STORAGE_HISTORY_KEY);
};

// API Services with Fallback
export const translateText = async (text) => {
  if (!text) return '';
  try {
    const response = await apiClient.post('/translate', { text });
    if (response.data?.translated_text && !response.data.translated_text.startsWith('[Mock')) {
      saveLocalHistoryItem('translation', text, response.data.translated_text);
      return response.data.translated_text;
    }
  } catch (e) {
    // API unavailable, use smart client engine
  }
  const result = translateClient(text);
  saveLocalHistoryItem('translation', text, result);
  return result;
};

export const transliterateText = async (text) => {
  if (!text) return '';
  try {
    const response = await apiClient.post('/transliterate', { text });
    if (response.data?.transliterated_text && !response.data.transliterated_text.startsWith('[Mock')) {
      saveLocalHistoryItem('transliteration', text, response.data.transliterated_text);
      return response.data.transliterated_text;
    }
  } catch (e) {
    // API fallback
  }
  const result = transliterateClient(text);
  saveLocalHistoryItem('transliteration', text, result);
  return result;
};

export const grammarCorrect = async (text) => {
  if (!text) return { corrected_text: '', explanation: '' };
  try {
    const response = await apiClient.post('/grammar-correct', { text });
    if (response.data?.corrected_text && !response.data.explanation?.includes('mock')) {
      saveLocalHistoryItem('grammar', text, response.data.corrected_text);
      return response.data;
    }
  } catch (e) {
    // API fallback
  }
  const result = grammarCorrectClient(text);
  saveLocalHistoryItem('grammar', text, result.corrected_text);
  return result;
};

export const generateCaption = async (topic, tone) => {
  try {
    const response = await apiClient.post('/generate-caption', { topic, tone });
    if (response.data?.captions && response.data.captions.length > 0 && !response.data.captions[0].includes('Telugu caption supremacy')) {
      saveLocalHistoryItem('caption', `Category: ${topic}, Tone: ${tone}`, response.data.captions.join('\n'));
      return response.data.captions;
    }
  } catch (e) {
    // API fallback
  }
  const result = generateCaptionClient(topic, tone);
  saveLocalHistoryItem('caption', `Category: ${topic}, Tone: ${tone}`, result.join('\n'));
  return result;
};

export const getDailyWord = async () => {
  try {
    const response = await apiClient.get('/daily-word');
    if (response.data && response.data.telugu_word) {
      return response.data;
    }
  } catch (e) {
    // API fallback
  }
  return getDailyWordClient();
};

export const getHistory = async () => {
  try {
    const response = await apiClient.get('/history');
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
  } catch (e) {
    // Fallback to local history
  }
  return getLocalHistory();
};

export const getQuotes = () => {
  return TELUGU_QUOTES;
};
