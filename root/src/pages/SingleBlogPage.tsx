import { NavLink, useParams } from "react-router";
import { BlogPostCard } from "../components/BlogPostCard/BlogPostCard";
import { useGraphQuery } from "../hooks/useGraphQuery";
import { getSingleBlog } from "../queries/singleBlog";
import type { BlogPostTypes } from "../types/blogTypes";
import { Box, Button, Paper } from "@mui/material";




export function SingleBlogPage() {
  const { slug } = useParams();
  const { data, error, isLoading } = useGraphQuery<BlogPostTypes>(getSingleBlog, { slug });
  console.log(data, error);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {String(error)}</div>;
  if (!data?.blogPost) return <div>Not found</div>;

  return (
    <>
      <Button variant="contained" color="primary" component={NavLink} to="/">Back to Home</Button>
      <Paper elevation={12} sx={{ m: 2, p: 2, bgcolor: "white" }}>
      <Box sx={{ m: 2, color: "black", borderRadius: 1, p: 2 }} className="flex flex-col items-center justify-center">
          <BlogPostCard
            key={data.blogPost.slug}
            title={data.blogPost.title}
            textContent={data.blogPost.textContent}
            image={data.blogPost.image}
            slug={data.blogPost.slug}
            date={new Date(data.blogPost.date).toLocaleDateString()}
          />
      </Box>
      </Paper>
    </>
  );
}