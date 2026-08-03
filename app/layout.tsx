import type { Metadata } from "next";
import { Inter,JetBrains_Mono,Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import {RegisterServiceWorker} from "@/components/register-sw";
const inter=Inter({subsets:["latin"],variable:"--font-inter"});const space=Space_Grotesk({subsets:["latin"],variable:"--font-space"});const mono=JetBrains_Mono({subsets:["latin"],variable:"--font-mono"});
export const metadata:Metadata={title:{default:"Apoorv Varshneya | Embedded Hardware Engineer",template:"%s | Apoorv Varshneya"},description:"Embedded hardware engineer focused on hardware validation, PCB bring-up, and wireless development boards.",metadataBase:new URL("https://apoorv-varshneya.vercel.app"),openGraph:{type:"website",title:"Apoorv Varshneya | Embedded Hardware Engineer",description:"Hardware validation, PCB bring-up, and embedded systems."},twitter:{card:"summary_large_image",title:"Apoorv Varshneya | Embedded Hardware Engineer"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body className={[inter.variable,space.variable,mono.variable].join(" ")}>{children}<RegisterServiceWorker/><Analytics/></body></html>}
