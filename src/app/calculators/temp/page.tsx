import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'تبدیل دما | دفتردستک', description: 'تبدیل دما از سلسیوس به فارنهایت.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="temp"/>;}
