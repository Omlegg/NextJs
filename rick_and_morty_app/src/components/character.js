import Link from "next/link";

export default async function Character({ post, url }) {
  let p = post;
  if (url != "undefined") {
    const result = await fetch(url);
    const data =await result.json();
    p = data;
    console.log(p);
  }
  return (
    <Link href={`/characters/${p.id}`}>
      <div
        key={p.id}
        style={{
          width: 200,
          height: 250,
          background: "#748DAE",
          borderRadius: 5,
        }}
        className="transition-transform duration-300 ease-in-out hover:scale-105 drop-shadow-lg  ..."
      >
        <img src={p.image} style={{ borderRadius: 5 }} />
        <h1 className = "text-white" style={{ textAlign: "center", fontWeight: 700 }}>{p.name}</h1>
      </div>
    </Link>
  );
}
