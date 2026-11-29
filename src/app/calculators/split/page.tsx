import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'تقسیم هزینه | دفتردستک', description: 'تقسیم هزینه بین افراد.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="split"/>;}
