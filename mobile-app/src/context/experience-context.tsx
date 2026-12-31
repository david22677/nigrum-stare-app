import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ExperienceValue = {
  recentlyViewed: string[];
  savedSizes: Record<string,string>;
  recentSearches: string[];
  rememberProduct: (id:string) => void;
  rememberSize: (id:string,size:string) => void;
  rememberSearch: (query:string) => void;
};
const ExperienceContext = createContext<ExperienceValue | null>(null);
const KEY = '@nigrum_stare_experience_v1';

export function ExperienceProvider({children}:{children:React.ReactNode}) {
  const [recentlyViewed,setRecentlyViewed] = useState<string[]>([]);
  const [savedSizes,setSavedSizes] = useState<Record<string,string>>({});
  const [recentSearches,setRecentSearches] = useState<string[]>([]);
  const [ready,setReady] = useState(false);
  useEffect(()=>{
    let active=true;
    AsyncStorage.getItem(KEY).then(raw=>{
      if(!active||!raw)return;
      const data=JSON.parse(raw);
      if(Array.isArray(data.recentlyViewed))setRecentlyViewed(data.recentlyViewed.slice(0,8));
      if(data.savedSizes&&typeof data.savedSizes==='object')setSavedSizes(data.savedSizes);
      if(Array.isArray(data.recentSearches))setRecentSearches(data.recentSearches.slice(0,5));
    }).catch(()=>{}).finally(()=>{if(active)setReady(true);});
    return()=>{active=false;};
  },[]);
  useEffect(()=>{if(ready)AsyncStorage.setItem(KEY,JSON.stringify({recentlyViewed,savedSizes,recentSearches})).catch(()=>{});},[ready,recentlyViewed,savedSizes,recentSearches]);
  const rememberProduct=useCallback((id:string)=>setRecentlyViewed(old=>[id,...old.filter(x=>x!==id)].slice(0,8)),[]);
  const rememberSize=useCallback((id:string,size:string)=>setSavedSizes(old=>({...old,[id]:size})),[]);
  const rememberSearch=useCallback((query:string)=>{const value=query.trim();if(value.length>1)setRecentSearches(old=>[value,...old.filter(x=>x.toLowerCase()!==value.toLowerCase())].slice(0,5));},[]);
  const value=useMemo(()=>({recentlyViewed,savedSizes,recentSearches,rememberProduct,rememberSize,rememberSearch}),[recentlyViewed,savedSizes,recentSearches,rememberProduct,rememberSize,rememberSearch]);
  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}
export function useExperience(){const value=useContext(ExperienceContext);if(!value)throw new Error('useExperience must be inside ExperienceProvider');return value;}
