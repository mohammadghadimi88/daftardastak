import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'شمارش روزها | دفتردستک', description: 'شمارش روزهای بین دو تاریخ.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="days"/>;}
