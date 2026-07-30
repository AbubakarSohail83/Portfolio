import "server-only";
import { cache } from "react";
import type { BlogPost } from "@/utils/blogTypes";
import { supabaseAdmin } from "@/utils/supabaseAdmin";

const publicPostFields =
  "id,title,slug,excerpt,content,category,tags,read_time,published_at,is_published,created_at";

export const getPublishedPosts = cache(async (): Promise<BlogPost[]> => {
  const { data, error } = await supabaseAdmin
    .from("blog_posts")
    .select(publicPostFields)
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Unable to load published articles:", error.message);
    return [];
  }

  return (data ?? []) as BlogPost[];
});

export const getPublishedPost = cache(async (slug: string): Promise<BlogPost | null> => {
  const { data, error } = await supabaseAdmin
    .from("blog_posts")
    .select(publicPostFields)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error(`Unable to load article "${slug}":`, error.message);
    return null;
  }

  return data as BlogPost | null;
});
