import { Box, Grid, Typography } from "@mui/material";
import { useGraphQuery } from "../hooks/useGraphQuery";
import { blogPostQuery } from "../queries/blogPost";
import { NavLink } from "react-router";
import ActionAreaCard from "../components/ActionAreaCard/ActionAreaCard";
import BasicTextFields from "../components/BasicTextField/BasicTextField";
import { useState } from "react";
import { RichText } from "@graphcms/rich-text-react-renderer";
import type { BlogPostTypes } from "../types/blogTypes";

export function Overview() {
  const { data } = useGraphQuery<BlogPostTypes>(blogPostQuery);
  console.log(data);
  const [search, setSearch] = useState("");

  const filteredBlogs = data?.blogPosts.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="bg-gray-800 flex flex-col items-center justify-between">
      <Typography variant="h1" sx={{ m: 2, fontSize: "4rem" }}>
        Travel Blogs
      </Typography>
      <Box sx={{ m: 2, color: "white", bgcolor: "white", borderRadius: 1 }}>
        <BasicTextFields
          label="Search"
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>
      


      <Grid
        container
        spacing={4}
        justifyContent="center"
        alignItems="center"
        className="flex flex-col items-center justify-center"
      >
        {filteredBlogs?.map((blog) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={blog.slug}
            justifyContent="center"
            alignItems="center"
            
          >
            <NavLink
              to={`/blog/${blog.slug}`}
              className="flex flex-col items-center justify-between"
            >
              <ActionAreaCard
                title={blog.title}
                textSummary={<RichText content={blog.textSummary?.raw} />}
                image={blog.image.url}
              />
            </NavLink>
          </Grid>
        ))}
      </Grid>
    </main>
  );
}
