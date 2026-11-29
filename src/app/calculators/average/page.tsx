import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'میانگین | دفتردستک', description: 'محاسبه میانگین مجموعه‌ای از اعداد.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="average"/>;}
