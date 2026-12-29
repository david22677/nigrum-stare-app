import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Appearance = 'mono' | 'field';
const palettes = {
 mono: { background:'#08090A', surface:'#141619', elevated:'#1D2125', glass:'rgba(255,255,255,0.075)', text:'#F7F7F5', muted:'#92979C', line:'rgba(255,255,255,0.13)', accent:'#F4F4F0', accentText:'#090A0B', soft:'#24282D' },
 field: { background:'#101B14', surface:'#18271D', elevated:'#243A2A', glass:'rgba(38,62,44,0.78)', text:'#F7FAF5', muted:'#B3C1B3', line:'rgba(232,244,232,0.14)', accent:'#A7BE9A', accentText:'#102015', soft:'#2E4934' },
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
