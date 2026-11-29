import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'محاسبه نسبت | دفتردستک', description: 'محاسبه نسبت دو عدد.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="ratio"/>;}
