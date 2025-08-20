import Character from "@/components/character";
import Link from "next/link";
import { ReactNode } from "react"


export interface Info {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  }
  
  export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: LocationRef;
    location: LocationRef;
    image: string;
    episode: string[];
    url: string;
    created: string;
  }
  
  export interface LocationRef {
    name: string;
    url: string;
  }



export default async function Characters() {
    const data = await fetch('https://rickandmortyapi.com/api/character')
    const posts = await data.json()
    return (
      <div style={{display:"grid", padding:20,gap:15}} className="grid grid-cols-7">
        {posts.results.map( (p: any)=> (
          <Character key={p.id} post={p} url={'undefined'}/>
        ))}
      </div>
    )
  }
