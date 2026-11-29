import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'تناسب | دفتردستک', description: 'محاسبه مقدار مجهول در تناسب.' };
import Tool from '@/components/CalculatorTool';
export default function Page(){return <Tool slug="proportion"/>;}
