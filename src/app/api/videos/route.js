import { getAllVideos, toCard } from '@/data/videos';

// Rebuilt with every sync deploy, so it always matches the published video pages.
export const dynamic = 'force-static';

// Compact list for the homepage search and pagination.
export function GET() {
  return Response.json(getAllVideos().map(toCard));
}
