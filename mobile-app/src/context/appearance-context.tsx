import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Appearance = 'mono' | 'field';
const palettes = {
 mono: { background:'#08090A', surface:'#141619', elevated:'#1D2125', glass:'rgba(255,255,255,0.075)', text:'#FFFFFF', muted:'#D1D4D1', line:'rgba(255,255,255,0.13)', accent:'#F4F4F0', accentText:'#090A0B', soft:'#24282D' },
 field: { background:'#10251C', surface:'#183328', elevated:'#244737', glass:'rgba(24,58,43,0.78)', text:'#FFFFFF', muted:'#E0E9E2', line:'rgba(238,248,240,0.16)', accent:'#315E49', accentText:'#FFFFFF', soft:'#2C4A39' },
} as const;
type Palette = { [K in keyof typeof palettes.mono]: string };
type AppearanceValue = { appearance: Appearance; colors: Palette; toggleAppearance: () => void };
const AppearanceContext = createContext<AppearanceValue | null>(null);
const KEY = '@nigrum_stare_appearance_v2';

export function AppearanceProvider({children}:{children:React.ReactNode}) {
 const [appearance,setAppearance] = useState<Appearance>('field');
 useEffect(()=>{ AsyncStorage.getItem(KEY).then(value=>{if(value==='mono'||value==='field')setAppearance(value)}).catch(()=>{}); },[]);
 const toggleAppearance = () => setAppearance(current=>{const next=current==='mono'?'field':'mono';AsyncStorage.setItem(KEY,next).catch(()=>{});return next;});
 const value = useMemo<AppearanceValue>(()=>({appearance,colors:palettes[appearance],toggleAppearance}),[appearance]);
 return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}
export function useAppearance(){const value=useContext(AppearanceContext);if(!value)throw new Error('useAppearance must be inside AppearanceProvider');return value;}
