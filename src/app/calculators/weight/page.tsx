import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'تبدیل وزن | دفتردستک', description: 'تبدیل واحدهای وزن به کیلوگرم.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="weight"/>;}
