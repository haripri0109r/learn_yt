import { SessionState, SessionRecord } from '../types';
import { expandKeywords } from './keyword-expansion';
import { recordDailyStats, getPrefs } from '../lib/storage';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function handleSessionMessage(message: any, sender: chrome.runtime.MessageSender, sendResponse: (res: any) => void) {
  const { type, tabId } = message;
  
  // if from popup, they pass tabId. if from content, we use sender.tab.id (should be rare for SESSION_ except overlay start)
  let targetTabId = tabId ?? sender.tab?.id;
  
  if (targetTabId) {
    try {
      const tab = await chrome.tabs.get(targetTabId);
      if (tab?.url?.startsWith('chrome-extension://')) {
        targetTabId = undefined; // Do not bind session to extension tab
      }
    } catch {
      // Tab might not exist or be accessible
    }
  }

  if (!targetTabId) {
    const ytTabs = await chrome.tabs.query({ url: "*://*.youtube.com/*" });
    if (ytTabs.length > 0 && ytTabs[0].id) {
      targetTabId = ytTabs[0].id;
    } else {
      const anyTabs = await chrome.tabs.query({});
      const ytTab = anyTabs.find(t => t.url && t.url.includes('youtube.com'));
      const nonExt = anyTabs.find(t => t.id && (!t.url || !t.url.startsWith('chrome-extension://')));
      targetTabId = ytTab?.id || nonExt?.id || anyTabs[0]?.id || 1;
    }
  }

  const sessionKey = `session_${targetTabId}`;

  try {
    if (type === 'SESSION_START') {
      let { topic, keywords } = message;

      // 1. Fast initial synchronous set so storage listeners see active session immediately (<5ms)
      const initialSession: SessionState = {
        status: 'active',
        topic,
        keywords: keywords && keywords.length > 0 ? keywords : [topic.toLowerCase().trim()],
        startTime: Date.now(),
        pausedDuration: 0,
        hiddenCount: 0,
        shownCount: 0
      };
      await chrome.storage.local.set({ [sessionKey]: initialSession, active_session: initialSession });

      if (!keywords || keywords.length === 0) {
        keywords = await expandKeywords(topic);
      }
      
      const session: SessionState = {
        status: 'active',
        topic,
        keywords,
        startTime: initialSession.startTime,
        pausedDuration: 0,
        hiddenCount: 0,
        shownCount: 0
      };
      
      // Update with fully expanded keywords
      await chrome.storage.local.set({ [sessionKey]: session, active_session: session });

      // Broadcast to all active tabs (skip extension pages)
      const tabs = await chrome.tabs.query({});
      for (const t of tabs) {
        if (t.id && t.id !== targetTabId && (!t.url || !t.url.startsWith('chrome-extension://'))) {
          const sess = { ...session, isMirror: true };
          await chrome.storage.local.set({ [`session_${t.id}`]: sess });
        }
      }
      
      sendResponse({ ok: true, session });
    }
    
    else if (type === 'SESSION_PAUSE') {
      const data = await chrome.storage.local.get(null);
      for (const key of Object.keys(data)) {
        if (key.startsWith('session_') || key === 'active_session') {
          const session = data[key] as SessionState;
          if (session && session.status === 'active') {
            session.status = 'paused';
            session.pauseStartedAt = Date.now();
            await chrome.storage.local.set({ [key]: session });
          }
        }
      }
      sendResponse({ ok: true });
    }
    
    else if (type === 'SESSION_RESUME') {
      const data = await chrome.storage.local.get(null);
      for (const key of Object.keys(data)) {
        if (key.startsWith('session_') || key === 'active_session') {
          const session = data[key] as SessionState;
          if (session && session.status === 'paused' && session.pauseStartedAt) {
            session.status = 'active';
            session.pausedDuration += Date.now() - session.pauseStartedAt;
            session.pauseStartedAt = undefined;
            await chrome.storage.local.set({ [key]: session });
          }
        }
      }
      sendResponse({ ok: true });
    }
    
    else if (type === 'SESSION_END') {
      const data = await chrome.storage.local.get(null);
      for (const key of Object.keys(data)) {
        if (key.startsWith('session_')) {
          const sess = data[key] as SessionState;
          const tId = parseInt(key.replace('session_', ''), 10);
          if (!isNaN(tId)) {
            await endSession(tId, sess);
          }
        }
      }
      await chrome.storage.local.remove('active_session');
      sendResponse({ ok: true });
    }
    
    else if (type === 'SESSION_FLUSH_STATS') {
      const { hiddenCount, shownCount } = message;
      const data = await chrome.storage.local.get(sessionKey);
      const session = data[sessionKey] as SessionState;
      if (session) {
        // Capture previous cumulative values BEFORE update
        const prevHidden = session.hiddenCount;
        const prevShown = session.shownCount;

        // Existing update (unchanged — Math.max for cumulative totals)
        session.hiddenCount = Math.max(session.hiddenCount, hiddenCount || 0);
        session.shownCount = Math.max(session.shownCount, shownCount || 0);
        await chrome.storage.local.set({ [sessionKey]: session });

        // Compute deltas for analytics (always >= 0 due to monotonic values)
        const deltaBlocked = session.hiddenCount - prevHidden;
        const deltaAllowed = session.shownCount - prevShown;
        if (deltaBlocked > 0 || deltaAllowed > 0) {
          await recordDailyStats(deltaAllowed, deltaBlocked, session.topic);
        }
      } else {
        // No active session — Always-On stats tracking fallback
        const alwaysOnKey = `alwayson_${targetTabId}`;
        const alwaysOnData = await chrome.storage.local.get(alwaysOnKey);
        const record = (alwaysOnData[alwaysOnKey] as { hiddenCount?: number; shownCount?: number } | undefined) || { hiddenCount: 0, shownCount: 0 };

        const prevHidden = record.hiddenCount || 0;
        const prevShown = record.shownCount || 0;

        const updatedRecord = {
          hiddenCount: Math.max(prevHidden, hiddenCount || 0),
          shownCount: Math.max(prevShown, shownCount || 0)
        };
        await chrome.storage.local.set({ [alwaysOnKey]: updatedRecord });

        const deltaBlocked = updatedRecord.hiddenCount - prevHidden;
        const deltaAllowed = updatedRecord.shownCount - prevShown;
        if (deltaBlocked > 0 || deltaAllowed > 0) {
          const prefs = await getPrefs();
          const topicName = prefs.careerPath || prefs.defaultTopic || 'Always-On';
          await recordDailyStats(deltaAllowed, deltaBlocked, topicName);
        }
      }
      sendResponse({ ok: true });
    }
    
    else {
      sendResponse({ error: 'Unknown session message type' });
    }
  } catch (err: unknown) {
    if (err instanceof Error) {
      sendResponse({ error: err.message });
    } else {
      sendResponse({ error: String(err) });
    }
  }
}

export async function endSession(tabId: number, session: SessionState) {
  const sessionKey = `session_${tabId}`;
  
  // Calculate duration
  let endTime = Date.now();
  if (session.status === 'paused' && session.pauseStartedAt) {
    endTime = session.pauseStartedAt;
  }
  
  const durationMs = endTime - session.startTime - session.pausedDuration;
  const durationSeconds = Math.floor(durationMs / 1000);
  
  // Only record if duration >= 1 second and not a mirror tab
  if (durationSeconds >= 1 && !session.isMirror) {
    const record: SessionRecord = {
      topic: session.topic,
      keywords: session.keywords,
      durationSeconds,
      hiddenCount: session.hiddenCount,
      shownCount: session.shownCount,
      date: new Date().toLocaleDateString('en-CA') // YYYY-MM-DD local approx
    };
    
    const data = await chrome.storage.local.get('focustube_history');
    let history: SessionRecord[] = (data.focustube_history as SessionRecord[]) || [];
    history.push(record);
    if (history.length > 365) history = history.slice(-365);
    
    await chrome.storage.local.set({ focustube_history: history });
  }
  
  await chrome.storage.local.remove([sessionKey, 'active_session']);
}
