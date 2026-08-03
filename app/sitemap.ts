import type {MetadataRoute} from "next";
import {projects} from "@/data/portfolio";
export default function sitemap():MetadataRoute.Sitemap{const base="https://apoorv-varshneya.vercel.app";return ["","/projects","/experience","/resume","/contact",...projects.map(p=>"/projects/"+p.slug)].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:"monthly",priority:path===""?1:.7}));}
