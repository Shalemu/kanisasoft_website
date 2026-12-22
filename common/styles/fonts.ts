import { Montserrat, Open_Sans } from "next/font/google";

// Site-wide fonts
//  - Open Sans  -> body text (Tailwind: font-sans, the default)
//  - Montserrat -> headings, buttons, labels (Tailwind: font-display)
export const openSans = Open_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-open-sans",
})

export const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-montserrat",
})
