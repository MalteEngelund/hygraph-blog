import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';


interface ActionAreaCardProps {
  title: string;
  textSummary: React.ReactNode;
  image: string;
}


export default function ActionAreaCard({ title, textSummary, image }: ActionAreaCardProps) {
  return (
    <Card sx={{ maxWidth: 400 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image}
          alt={title}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {textSummary}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
