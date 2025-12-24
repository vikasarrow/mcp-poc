import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getMockUserSession } from "lib/mock";
import type { ChatThread } from "app-types/chat";
import type { User } from "app-types/user";
import { DEFAULT_MODEL } from "lib/ai/models";
import { MCPServerInfo } from "app-types/mcp";
import { PromptVersionKey } from "@/lib/ai/prompts";

// --- Client Data ---
export const CLIENTS = [
  { id: "5cbaf6834e8bbf054fad4e19", name: "Tower 360 GmbH" },
  { id: "5d0fc0086b7f9e3fd5006049", name: "HIH" },
  { id: "5d545b59e1218d462f78f5fd", name: "Momeni (Deleted)" },
  { id: "5dc945a4785fda14b8fb9824", name: "Precinct (Deleted)" },
  { id: "5e1c8d288cfac89741c3bc81", name: "Independencia (Deleted)" },
  { id: "5e3d4778b314f612a60d8f44", name: "Balaji" },
  { id: "5e6a6864677007588b040ab3", name: "Union Investments (Deleted)" },
  { id: "5e8cdab2216015c9511b4079", name: "ADIA (Deleted)" },
  { id: "5cbddb2b4e8bbf51d743eb41", name: "Swiss Prime Site" },
  { id: "5cbdee794e8bbf56b296a6b9", name: "Wincasa AG" },
  { id: "628a378197116cd36ad92405", name: "Ampega" },
  { id: "633ee7d8ddddfea20ae39917", name: "Asga Pensionskasse Genossenschaft" },
  { id: "63df89da70bc8b7175c0ec54", name: "Wealthcap" },
  { id: "63df90c170bc8b7175c0ec6b", name: "IC Immobilien" },
  { id: "5f96ffad0b91d637badbedd8", name: "Planning Stage Env" },
  { id: "664b5def70bc8b309e4c4eb2", name: "Stage DEMO" },
  { id: "668bf62c70bc8b309e4c4eea", name: "Investa Capital Management" },
  { id: "674d47d0d19068ceb7355f97", name: "PROREM" },
];
// --------------------

export interface AppState {
  threadList: ChatThread[];
  mcpList: MCPServerInfo[];
  currentThreadId: string | null;
  user: User;
  activeTool: boolean;
  model: string;
  selectedClientId: string | null;
  selectedPromptVersion: PromptVersionKey;
  reportMode: boolean;
  currentSlides: Array<{
    id: string;
    type: string;
    content: string;
    data: any;
    status: 'pending' | 'generating' | 'complete';
  }>;
}

export interface AppDispatch {
  mutate: (state: Partial<AppState>) => void;
  setSelectedClientId: (clientId: string | null) => void;
  setSelectedPromptVersion: (version: PromptVersionKey) => void;
  toggleReportMode: () => void;
  addSlide: (slide: AppState['currentSlides'][0]) => void;
  updateSlide: (id: string, updates: Partial<AppState['currentSlides'][0]>) => void;
  clearSlides: () => void;
}

export interface AppGetters {
  getCurrentThread(): ChatThread | null;
}

export const appStore = create<AppState & AppDispatch & AppGetters>()(
  persist(
    (set, get) => ({
      threadList: [],
      mcpList: [],
      currentThreadId: null,
      user: getMockUserSession(),
      activeTool: true,
      modelList: [],
      model: DEFAULT_MODEL,
      // Set HIH as default client (ID: 5d0fc0086b7f9e3fd5006049)
      selectedClientId: "5d0fc0086b7f9e3fd5006049", // HIH
      selectedPromptVersion: 'P2', // Use P2 as the default prompt version
      reportMode: false,
      currentSlides: [],
      getCurrentThread: () =>
        get().threadList.find(
          (thread) => thread.id === get().currentThreadId,
        ) || null,
      mutate: set,
      setSelectedClientId: (clientId) => set({ selectedClientId: clientId }),
      setSelectedPromptVersion: (version) => set({ selectedPromptVersion: version }),
      toggleReportMode: () => set((state) => ({ reportMode: !state.reportMode })),
      addSlide: (slide) => set((state) => ({ currentSlides: [...state.currentSlides, slide] })),
      updateSlide: (id, updates) => set((state) => {
        console.log('[Store] updateSlide called:', {
          slideId: id,
          updates,
          currentSlides: state.currentSlides.length,
          targetSlide: state.currentSlides.find(s => s.id === id)
        });
        
        const updatedSlides = state.currentSlides.map(slide => 
          slide.id === id ? { ...slide, ...updates } : slide
        );
        
        console.log('[Store] After update:', {
          slideId: id,
          updatedSlide: updatedSlides.find(s => s.id === id)
        });
        
        return { currentSlides: updatedSlides };
      }),
      clearSlides: () => set({ currentSlides: [] }),
    }),
    {
      name: "mc-app-store",
      partialize: (state) => ({
        model: state.model || DEFAULT_MODEL,
        activeTool: state.activeTool,
        // Don't persist reportMode or currentSlides
      }),
    },
  ),
);
