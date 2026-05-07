import { RichText } from "@graphcms/rich-text-react-renderer"
import { Typography } from "@mui/material"


interface BlogPostCardProps {
  title: string
  textContent: {
    raw: any
  }
  image?: {
    url: string
  }
  slug: string
  date: string
}


export function BlogPostCard({ title, textContent, image, slug, date }: BlogPostCardProps) {
  return (
    <div key={slug} className='flex flex-col gap-4'>
      <Typography variant="h1" sx={{ fontSize: "3rem" }} >{title}</Typography>
      <Typography variant="body1">{date}</Typography>
        {/* <Typography variant="body1"> */}
          <RichText content={textContent.raw} />
        {/* </Typography> */}
      
      {image && <img src={image.url} alt={title} className="" />}
    </div>
  )
}