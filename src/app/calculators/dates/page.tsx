import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'اختلاف دو تاریخ | دفتردستک', description: 'محاسبه فاصله روزها بین دو تاریخ.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="dates"/>;}
