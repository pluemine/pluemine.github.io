import { Anuphan, Hanken_Grotesk } from 'next/font/google';

const latin = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-latin' });
const thai = Anuphan({ subsets: ['thai'], variable: '--font-thai', preload: false });

/** Goes on `<html>`, so that the type tokens find both fonts. */
export const fontVariables = `${latin.variable} ${thai.variable}`;
