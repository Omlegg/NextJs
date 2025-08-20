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
    const data = await fetch('https://rickandmortyapi.com/api/episode')
    const posts = await data.json()
    return (
      <ul style={{display:"grid", padding:20,gap:15}} className="grid grid-cols-5">
        {posts.results.map( (post:any)=> (
            <Link href = {`/episodes/${post.id}`}>
          <li key={post.id} style={{width:200, height:120,background:"#748DAE",borderRadius:5, padding:15}} className="transition-transform duration-300 ease-in-out hover:scale-120  ..." 
          >
            <h1  style={{textAlign:"center",fontWeight:700}}>{post.name}</h1>
            <h1  style={{textAlign:"center",fontWeight:700}}>{post.episode}</h1>
            
          </li>
          </Link>
        ))}
      </ul>
    )
  }
