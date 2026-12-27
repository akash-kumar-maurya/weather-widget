import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

function Show({info}) {

  return (
    <div className="show-box">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          component="img"
          alt={info.conditionText}
          height="140"
          image={info.conditionIcon}
          sx={{ objectFit: "contain" }}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography variant="h2">{info.temp}°C</Typography>
          <Typography gutterBottom>{info.conditionText}</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Feels like: {info.feelslike}°C
            <br />
            Humidity: {info.humidity}%
            <br />
            Chance of rain: {info.chanceOfRain}%
          </Typography>
          <Typography variant="caption">
            Last updated: {info.latsUpdated}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

export default Show;
