"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
// Importação do FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faCalendarDays,
  faUser,
  faArrowRight,
  faHashtag,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

import Formulario from "./components/form";

//const posts = [
//  // Adicione mais posts conforme necessário...
//  {
//    id: 1,
//    title: "A Revolução do Next.js 15 e React Server Components",
//    excerpt: "Entenda como a renderização no lado do servidor está mudando a performance da web moderna.",
//    category: "Next.js",
//    author: "Diego Tech",
//    date: "30 Jan, 2026",
//    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800",
//  },
//];

export default function BlogHome() {
  const [posts, setPosts] = useState([]);
  const [painelPublicar, setPainelPublicar] = useState(false);

  const router = useRouter();

  const fetchPosts = () => {
    axios
      .get("http://localhost:8000/api/posts/")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  };

  const handleDelete = async (id) => {

    try {
      const response = await axios.delete(`http://localhost:8000/api/posts/${id}/`)

      if(response.status === 204 | response.status === 200){
        ("Artigo deletado com sucesso!")
        fetchPosts()
      }
    }catch(error) {
      console.log("Erro na API:", error)
    }
  };

  // 2. O useEffect apenas chama ela na primeira vez
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900">
      {/* Header com Blur Nativo */}
      <header className="sticky top-0 z-10 bg-white/70 backdrop-blur-xl border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity"
          >
            NEXT<span className="text-blue-600">BLOG.</span>
          </Link>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Artigos
              </Link>
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Categorias
              </Link>
            </div>

            <div className="relative group">
              <FontAwesomeIcon
                icon={faSearch}
                className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
              />
              <input
                type="text"
                placeholder="Pesquisar..."
                className="bg-slate-100 border-none rounded-xl py-2 pl-9 pr-4 text-sm focus:ring-2 focus:ring-blue-500 w-32 md:w-48 transition-all"
              />
            </div>
            <button
              className="bg-blue-700 text-white py-2 px-2 rounded-xl text-sm cursor-pointer"
              onClick={(e) => setPainelPublicar(!painelPublicar)}
            >
              Nova Postagem
            </button>
          </div>
        </div>
      </header>
      {painelPublicar === true && (
        <div className="fixed z-10 w-full h-full bottom-10">
          <Formulario
            event={() => {
              setPainelPublicar(painelPublicar === false);
              fetchPosts();
            }}
          />
          <div className="bg-black/70 w-screen h-screen -z-1 fixed top-0"></div>
        </div>
      )}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Título da Seção */}
        <div className="mb-12">
          <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2 flex items-center gap-2">
            <FontAwesomeIcon icon={faHashtag} className="w-3 h-3" /> Feed
            Atualizado
          </h2>
          <h1 className="text-4xl font-bold text-slate-900">
            Destaques da Semana
          </h1>
        </div>

        {/* Grid Dinâmico */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col group cursor-pointer"
            >
              {/* Container de Imagem Otimizada pelo Next.js */}
              <div className="relative h-64 w-full rounded-3xl overflow-hidden mb-6 shadow-2xl shadow-slate-200">
                <Image 
                  src={"https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800"}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Conteúdo */}
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-[11px] font-bold uppercase text-slate-400">
                  <span className="text-blue-600">{post.category}</span>
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendarDays} className="w-3" />{" "}
                    {post.data}
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-tight group-hover:text-blue-600 transition-colors">
                  {post.titulo}
                </h3>

                <p className="text-slate-500 leading-relaxed line-clamp-2">
                  {post.descricao}
                </p>

                <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={faUser}
                        className=" w-4 h-4 text-blue-600 text-xs"
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-700">
                      {post.autor}
                    </span>
                    <button type="button" onClick={() => handleDelete(post.id)} className="bg-emerald-700 text-white p-1 cursor-pointer">Deletar</button>
                  </div>

                  <Link
                    href={`/blog/${post.id}`}
                    className="p-2 bg-slate-900 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-blue-600 transition-colors"
                  >
                    <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
