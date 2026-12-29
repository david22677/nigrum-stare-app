import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Appearance = 'mono' | 'field';
const palettes = {
 mono: { background:'#0B2018', surface:'#10291F', elevated:'#244B3B', glass:'rgba(16,41,31,0.94)', text:'#F1F0E9', muted:'#A7B0A9', line:'rgba(241,240,233,0.12)', accent:'#244B3B', accentText:'#F1F0E9', soft:'#10291F' },
 field: { background:'#10291F', surface:'#0B2018', elevated:'#244B3B', glass:'rgba(11,32,24,0.96)', text:'#F1F0E9', muted:'#A7B0A9', line:'rgba(241,240,233,0.14)', accent:'#244B3B', accentText:'#F1F0E9', soft:'#0B2018' },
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
