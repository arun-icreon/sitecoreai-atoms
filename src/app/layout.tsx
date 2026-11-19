import './globals.css';
import scConfig from 'sitecore.config';
import { isSiteThemingEnabled, THEMING_BODY_CLASS_NAME } from '@sitecore-content-sdk/nextjs';
import { Geist } from "next/font/google";
import { cn } from "components/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body
        className={
          isSiteThemingEnabled(scConfig.theming.mode) ? THEMING_BODY_CLASS_NAME : undefined
        }
      >
        {children}
      </body>
    </html>
  );
}
