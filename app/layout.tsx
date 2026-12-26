import type { Metadata } from "next";
import { Inter,JetBrains_Mono,Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import {RegisterServiceWorker} from "@/components/register-sw";
const inter=Inter({subsets:["latin"],variable:"--font-inter"});const space=Space_Grotesk({subsets:["latin"],variable:"--font-space"});const mono=JetBrains_Mono({subsets:["latin"],variable:"--font-mono"});
export const metadata:Metadata={title:{default:"Apoorv Varshneya | Embedded Hardware Engineer",template:"%s | Apoorv Varshneya"},description:"Embedded hardware engineer focused on hardware validation, PCB bring-up, and wireless development boards.",metadataBase:new URL("https://apoorv-varshneya.vercel.app"),openGraph:{type:"website",title:"Apoorv Varshneya | Embedded Hardware Engineer",description:"Hardware validation, PCB bring-up, and embedded systems."},twitter:{card:"summary_large_image",title:"Apoorv Varshneya | Embedded Hardware Engineer"}};
const person={"@context":"https://schema.org","@type":"Person",name:"Apoorv Varshneya",jobTitle:"Electronics R&D Engineer",url:"https://apoorv-varshneya.vercel.app",sameAs:["https://github.com/apoorvarshneya","https://linkedin.com/in/apoorv-varshneya"]};

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body className={[inter.variable,space.variable,mono.variable].join(" ")}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/>{children}<RegisterServiceWorker/><Analytics/></body></html>}
