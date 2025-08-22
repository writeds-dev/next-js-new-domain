"use client"

import { useEffect, useState } from "react";
import PdfModal from "./pdfModal";


export default function FranchiseForm(){

    const [isClient, setIsClient] = useState(false)
 
    useEffect(() => {
      setIsClient(true)
    }, [])

    return <h1>{isClient && <PdfModal open={true} onClose={() => {}} />}</h1>

}