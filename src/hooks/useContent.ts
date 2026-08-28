import { useQuery } from "@tanstack/react-query";
import {
  getEvents,
  getEventByIdOrSlug,
  getBlogList,
  getBlogPostByIdOrSlug,
  Event,
  BlogPost,
  BlogPostSummary,
} from "@/lib/adminStore";

const STALE_TIME = 5 * 60 * 1000; // 5 minutes
const GC_TIME = 15 * 60 * 1000; // 15 minutes

export const useEventsQuery = () => {
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: getEvents,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });
};

export const useEventQuery = (idOrSlug: string | undefined) => {
  return useQuery<Event | null>({
    queryKey: ["event", idOrSlug],
    queryFn: () => (idOrSlug ? getEventByIdOrSlug(idOrSlug) : Promise.resolve(null)),
    enabled: !!idOrSlug,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });
};

export const useBlogsQuery = () => {
  return useQuery<BlogPostSummary[]>({
    queryKey: ["blogs_list"],
    queryFn: getBlogList,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });
};

export const useBlogPostQuery = (idOrSlug: string | undefined) => {
  return useQuery<BlogPost | null>({
    queryKey: ["blog_post", idOrSlug],
    queryFn: () => (idOrSlug ? getBlogPostByIdOrSlug(idOrSlug) : Promise.resolve(null)),
    enabled: !!idOrSlug,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });
};
