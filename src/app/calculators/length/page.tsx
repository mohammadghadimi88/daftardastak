import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'تبدیل طول | دفتردستک', description: 'تبدیل واحدهای طول به متر.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="length"/>;}
