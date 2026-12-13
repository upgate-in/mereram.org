import type { APIRoute } from 'astro';
import { CHAUPAIS } from '@/lib/chaupai';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(CHAUPAIS), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
