"use client"
import { ImgHTMLAttributes } from "react"

type ManImageProps = ImgHTMLAttributes<HTMLImageElement> & {
    manNumber: number
}

export default function ManImage({ manNumber, ...props }: ManImageProps) {
    const manList = [
        {
            src: "ugly1.png"
        },
        {
            src: "ugly2.png"
        },
        {
            src: "ugly5.png"
        },
        {
            src: "ugly4.png"
        },
        {
            src: "ugly3.png"
        },
        {
            src: "ugly6.png"
        },
        {
            src: "ugly7.png"
        },
        {
            src: "fatCookie.png"
        },
        {
            src: "adam.png"
        },
        {
            src: "jawlineBoss.png"
        },
        {
            src: "mtn1.png"
        },
        {
            src: "mtn2.png"
        },
        {
            src: "mtn3.png"
        },
        {
            src: "mtn7.png"
        },
        {
            src: "mtn6.png"
        },
        {
            src: "mtn5.png"
        },
        {
            src: "mtn4.png"
        },
        {
            src: "wolf.png"
        },
        {
            src: "cookiePrime.png"
        },
        {
            src: "chico.png"
        },
        {
            src: "davidLaid.png"
        },
        {
            src: "barret.png"
        },
        {
            src: "handsome2.png"
        },
        {
            src: "handsome1.png"
        },
        {
            src: "zeta.png"
        },
    ]

    if (!manList[manNumber]) {
        return <div></div>
    }

    return <img {...props} src={"moggers/" + manList[manNumber].src} alt={`Man ${manNumber}`} />
}