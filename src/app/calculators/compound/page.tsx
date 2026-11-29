import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'سود مرکب | دفتردستک', description: 'محاسبه سود مرکب و رشد سرمایه.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="compound"/>;}
